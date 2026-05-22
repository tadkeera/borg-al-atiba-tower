create or replace function log_audit_changes()
returns trigger
language plpgsql
security definer
as $$
declare
  v_actor_type text := coalesce(current_setting('request.jwt.claim.role', true), 'system');
  v_actor_id uuid := null;
begin
  if TG_OP = 'INSERT' then
    insert into audit_logs (
      actor_type,
      actor_id,
      action,
      entity_type,
      entity_id,
      before_data,
      after_data,
      metadata
    )
    values (
      v_actor_type,
      v_actor_id,
      TG_OP,
      TG_TABLE_NAME,
      coalesce((to_jsonb(NEW) ->> 'id')::uuid, null),
      null,
      to_jsonb(NEW),
      jsonb_build_object('source', 'trigger')
    );
    return NEW;

  elsif TG_OP = 'UPDATE' then
    insert into audit_logs (
      actor_type,
      actor_id,
      action,
      entity_type,
      entity_id,
      before_data,
      after_data,
      metadata
    )
    values (
      v_actor_type,
      v_actor_id,
      TG_OP,
      TG_TABLE_NAME,
      coalesce((to_jsonb(NEW) ->> 'id')::uuid, null),
      to_jsonb(OLD),
      to_jsonb(NEW),
      jsonb_build_object('source', 'trigger')
    );
    return NEW;

  elsif TG_OP = 'DELETE' then
    insert into audit_logs (
      actor_type,
      actor_id,
      action,
      entity_type,
      entity_id,
      before_data,
      after_data,
      metadata
    )
    values (
      v_actor_type,
      v_actor_id,
      TG_OP,
      TG_TABLE_NAME,
      coalesce((to_jsonb(OLD) ->> 'id')::uuid, null),
      to_jsonb(OLD),
      null,
      jsonb_build_object('source', 'trigger')
    );
    return OLD;
  end if;

  return null;
end;
$$;

drop trigger if exists trg_audit_doctors on doctors;
create trigger trg_audit_doctors
after insert or update or delete on doctors
for each row execute function log_audit_changes();

drop trigger if exists trg_audit_doctor_schedules on doctor_schedules;
create trigger trg_audit_doctor_schedules
after insert or update or delete on doctor_schedules
for each row execute function log_audit_changes();

drop trigger if exists trg_audit_bookings on bookings;
create trigger trg_audit_bookings
after insert or update or delete on bookings
for each row execute function log_audit_changes();

drop trigger if exists trg_audit_whatsapp_settings on whatsapp_settings;
create trigger trg_audit_whatsapp_settings
after insert or update or delete on whatsapp_settings
for each row execute function log_audit_changes();

drop trigger if exists trg_audit_notifications on notifications;
create trigger trg_audit_notifications
after insert or update or delete on notifications
for each row execute function log_audit_changes();
