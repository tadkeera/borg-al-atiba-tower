create extension if not exists pgcrypto;
do $$ begin
create type role_enum as enum ('system_admin', 'receptionist');
exception when duplicate_object then null; end $$;
do $$ begin
create type shift_enum as enum ('morning', 'evening');
exception when duplicate_object then null; end $$;
do $$ begin
create type payment_status_enum as enum ('pending', 'paid', 'cancelled');
exception when duplicate_object then null; end $$;
do $$ begin
create type bot_step_enum as enum (
'idle',
'doctor_selected',
'shift_selected',
'date_selected',
'name_selected',
'confirmed'
  );
exception when duplicate_object then null; end $$;
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  full_name text,
  role role_enum not null default 'receptionist',
  created_at timestamptz not null default now()
);
create table if not exists doctors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  speciality text not null,
  allow_second_week_booking boolean not null default false,
  limit_two_patients_per_number boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists doctor_schedules (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id) on delete cascade,
  weekday int not null check (weekday between 0 and 6),
  shift shift_enum not null,
  max_capacity int not null check (max_capacity > 0),
  available_capacity int not null check (available_capacity >= 0),
  queue_counter int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
unique (doctor_id, weekday, shift)
);
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  doctor_id uuid not null references doctors(id) on delete cascade,
  schedule_id uuid not null references doctor_schedules(id) on delete cascade,
  patient_name text not null,
  whatsapp_number text not null,
  weekday int not null,
  shift shift_enum not null,
  booking_date date not null,
  queue_number int not null,
  payment_status payment_status_enum not null default 'pending',
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  cancelled_at timestamptz,
unique (doctor_id, booking_date, shift, patient_name)
);
create table if not exists whatsapp_settings (
  id uuid primary key default gen_random_uuid(),
  api_token text,
  phone_number_id text,
  business_phone_number text,
  meta_app_secret text,
  verify_token text,
  yemen_country_code text not null default '+967',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists bot_sessions (
  id uuid primary key default gen_random_uuid(),
  whatsapp_number text unique not null,
  current_step bot_step_enum not null default 'idle',
  selected_doctor_id uuid references doctors(id) on delete set null,
  selected_schedule_id uuid references doctor_schedules(id) on delete set null,
  selected_shift shift_enum,
  selected_booking_date date,
  temp_patient_name text,
  temp_patient_number text,
  last_interaction_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references bookings(id) on delete cascade,
  whatsapp_number text not null,
  notification_type text not null,
  scheduled_at timestamptz not null,
  sent_at timestamptz,
  status text not null default 'pending',
  payload jsonb,
  provider_message_id text,
  error_message text,
  retry_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_type text not null,
  actor_id uuid,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  before_data jsonb,
  after_data jsonb,
  metadata jsonb,
  created_at timestamptz not null default now()
);
create table if not exists webhook_logs (
  id uuid primary key default gen_random_uuid(),
  direction text not null,
  source text not null,
  payload jsonb not null,
  status text not null default 'received',
  error_message text,
  created_at timestamptz not null default now()
);
create index if not exists idx_bookings_doctor_date on bookings(doctor_id, booking_
create index if not exists idx_bookings_phone on bookings(whatsapp_number);
create index if not exists idx_schedules_doctor_weekday on doctor_schedules(doctor_i
create index if not exists idx_bot_sessions_number on bot_sessions(whatsapp_number);
create index if not exists idx_notifications_pending on notifications(status, schedu
create index if not exists idx_audit_logs_created_at on audit_logs(created_at desc);
create index if not exists idx_webhook_logs_created_at on webhook_logs(created_at de
create or replace function reset_weekly_capacities()
returns void
language plpgsql
as $$
begin
update doctor_schedules
set available_capacity = max_capacity,
      queue_counter = 0,
      updated_at = now()
where is_active = true;
end;
$$;
create or replace function cancel_expired_pending_bookings()
returns void
language plpgsql
as $$
begin
update bookings
set payment_status = 'cancelled',
      cancelled_at = now()
where payment_status = 'pending'
and created_at <= now() - interval '48 hours';
update doctor_schedules ds
set available_capacity = least(ds.max_capacity, ds.available_capacity + x.cnt),
      updated_at = now()
from (
select schedule_id, count(*)::int as cnt
from bookings
where payment_status = 'cancelled'
and cancelled_at >= now() - interval '5 minutes'
group by schedule_id
  ) x
where ds.id = x.schedule_id;
end;
$$;
create or replace function create_booking_atomic(
  p_doctor_id uuid,
  p_schedule_id uuid,
  p_patient_name text,
  p_whatsapp_number text,
  p_booking_date date
)
returns table (
  booking_id uuid,
  queue_number int,
  shift shift_enum,
  doctor_name text,
  patient_name text,
  booking_date date,
  payment_deadline date
)
language plpgsql
security definer
as $$
declare
  v_doctor doctors%rowtype;
  v_schedule doctor_schedules%rowtype;
  v_duplicate boolean;
  v_weekday int;
  v_queue int;
  v_deadline date;
begin
select * into v_doctor
from doctors
where id = p_doctor_id and is_active = true;
  if not found then
    raise exception 'DOCTOR_NOT_FOUND';
end if;
select * into v_schedule
from doctor_schedules
where id = p_schedule_id
and doctor_id = p_doctor_id
and is_active = true
for update;
  if not found then
    raise exception 'SCHEDULE_NOT_FOUND';
end if;
  v_weekday := extract(dow from p_booking_date::timestamptz at time zone 'Asia/Aden
  if v_weekday = 5 then
    raise exception 'FRIDAY_NOT_ALLOWED';
end if;
  if v_schedule.weekday <> v_weekday then
    raise exception 'INVALID_WEEKDAY';
end if;
  if v_schedule.available_capacity <= 0 then
    raise exception 'NO_CAPACITY';
end if;
  if v_doctor.limit_two_patients_per_number then
    if (
select count(*)
from bookings b
where b.doctor_id = p_doctor_id
and b.whatsapp_number = p_whatsapp_number
and b.payment_status in ('pending','paid')
    ) >= 2 then
      raise exception 'PHONE_LIMIT_REACHED';
end if;
end if;
select exists (
select 1
from bookings b
where b.doctor_id = p_doctor_id
and b.booking_date = p_booking_date
and b.patient_name ilike p_patient_name
and b.payment_status in ('pending','paid')
  ) into v_duplicate;
  if v_duplicate then
    raise exception 'DUPLICATE_NAME';
end if;
  v_queue := v_schedule.queue_counter + 1;
  v_deadline := (now() at time zone 'Asia/Aden')::date + 2;
update doctor_schedules
set available_capacity = available_capacity - 1,
      queue_counter = queue_counter + 1,
      updated_at = now()
where id = p_schedule_id;
insert into bookings (
    doctor_id,
    schedule_id,
    patient_name,
    whatsapp_number,
    weekday,
    shift,
    booking_date,
    queue_number,
    payment_status
  )
values (
    p_doctor_id,
    p_schedule_id,
    p_patient_name,
    p_whatsapp_number,
    v_weekday,
    v_schedule.shift,
    p_booking_date,
    v_queue,
'pending'
  )
  returning id into booking_id;
  booking_id := booking_id;
  queue_number := v_queue;
  shift := v_schedule.shift;
  doctor_name := v_doctor.name;
  patient_name := p_patient_name;
  booking_date := p_booking_date;
  payment_deadline := v_deadline;
return next;
end;
$$;
2) RLS