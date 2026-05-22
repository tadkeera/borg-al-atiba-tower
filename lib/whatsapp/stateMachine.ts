import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { createClient } from "@/lib/supabase/server";
dayjs.extend(utc);
dayjs.extend(timezone);
const TZ = "Asia/Aden";
type Shift = "morning" | "evening";
function nowYemen() {
return dayjs().tz(TZ);
}
function normalizeText(input: string) {
return input.trim().replace(/\s+/g, " ");
}
function getWeekdayAden(dateStr: string) {
return dayjs(dateStr).tz(TZ).day();
}
function formatArabicDay(dayNum: number) {
const map: Record<number, string> = {
0: "األحد",
1: "الثنين",
2: "الثالثاء",
3: "األربعاء",
4: "الخميس",
5: "الجمعة",
6: "السبت"
  };
return map[dayNum] ?? "";
}
function formatShift(shift: Shift) {
return shift === "morning" ? "مسائية" : "صباحية";
}
function queueCircle(n: number) {
const map: Record<number, string> = {
1: "❶",
2: "❷",
3: "❸",
4: "❹",
5: "❺",
6: "❻",
7: "❼",
8: "❽",
9: "❾"
  };
return map[n] ?? String(n);
}
async function getOrCreateSession(supabase: any, whatsappNumber: string) {
const { data: existing } = await supabase
    .from("bot_sessions")
    .select("*")
    .eq("whatsapp_number", whatsappNumber)
    .maybeSingle();
if (existing) return existing;
const { data } = await supabase
    .from("bot_sessions")
    .insert({
whatsapp_number: whatsappNumber,
current_step: "idle",
last_interaction_at: new Date().toISOString()
    })
    .select("*")
    .single();
return data;
}
async function touchSession(supabase: any, whatsappNumber: string, patch: any) {
await supabase
    .from("bot_sessions")
    .update({
      ...patch,
last_interaction_at: new Date().toISOString(),
updated_at: new Date().toISOString()
    })
    .eq("whatsapp_number", whatsappNumber);
}
async function resetSession(supabase: any, whatsappNumber: string) {
await supabase
    .from("bot_sessions")
    .update({
current_step: "idle",
selected_doctor_id: null,
selected_schedule_id: null,
selected_shift: null,
selected_booking_date: null,
temp_patient_name: null,
temp_patient_number: null,
last_interaction_at: new Date().toISOString(),
updated_at: new Date().toISOString()
    })
    .eq("whatsapp_number", whatsappNumber);
}
async function listDoctors(supabase: any) {
const { data } = await supabase
    .from("doctors")
    .select("id,name,speciality,is_active")
    .eq("is_active", true)
    .order("created_at", { ascending: true });
return data ?? [];
}
async function getDoctor(supabase: any, doctorId: string) {
const { data } = await supabase
    .from("doctors")
    .select("*")
    .eq("id", doctorId)
    .maybeSingle();
return data;
}
async function getSchedulesForDoctor(supabase: any, doctorId: string) {
const { data } = await supabase
    .from("doctor_schedules")
    .select("*")
    .eq("doctor_id", doctorId)
    .eq("is_active", true)
    .order("weekday", { ascending: true })
    .order("shift", { ascending: true });
return data ?? [];
}
async function validateBooking(supabase: any, schedule: any, bookingDate: string, do
const weekday = getWeekdayAden(bookingDate);
if (weekday === 5) {
return { ok: false, msg: "الطبيب لعيادة المحددة األيام من يوم اختيار الرجاء ،ًعذر" };
  }
if (schedule.weekday !== weekday) {
return { ok: false, msg: "الطبيب لعيادة المحددة األيام من يوم اختيار الرجاء ،ًعذر" };
  }
if (schedule.available_capacity <= 0) {
return { ok: false, msg: "آخر يوم اختيار الرجاء ،اليوم هذا في التسجيل اكتمل" };
  }
if (doctor.limit_two_patients_per_number) {
const { count } = await supabase
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("doctor_id", doctor.id)
      .eq("whatsapp_number", whatsappNumber)
      .in("payment_status", ["pending", "paid"]);
if ((count ?? 0) >= 2) {
return { ok: false, msg: "الطبيب هذا مع الرقم لهذا المسموح األقصى الحد إلى الوصول تم لقد ،ر
    }
  }
return { ok: true, msg: "" };
}
async function createAtomicBooking(supabase: any, params: {
  doctorId: string;
  scheduleId: string;
  patientName: string;
  whatsappNumber: string;
  bookingDate: string;
}) {
const { data, error } = await supabase.rpc("create_booking_atomic", {
p_doctor_id: params.doctorId,
p_schedule_id: params.scheduleId,
p_patient_name: params.patientName,
p_whatsapp_number: params.whatsappNumber,
p_booking_date: params.bookingDate
  });
if (error) throw error;
return data?.[^9_0];
}
export async function handleIncomingText(whatsappNumber: string, text: string) {
const supabase = await createClient();
const session = await getOrCreateSession(supabase, whatsappNumber);
const message = normalizeText(text);
const expired = session.current_step !== "idle" && nowYemen().diff(dayjs(session.l
if (expired) {
await resetSession(supabase, whatsappNumber);
return "جديد من للبدء 'تسجيل' كلمة إرسال الرجاء .الجلسة مدة انتهت ،ًعذر.";
  }
if (message === "تسجيل") {
const doctors = await listDoctors(supabase);
await resetSession(supabase, whatsappNumber);
await touchSession(supabase, whatsappNumber, { current_step: "doctor_selected" }
const list = doctors.map((d: any, i: number) => `${i + 1}- د. ${d.name} (${d.spe
return `لديه التسجيل تريد الذي الطبيب رقم إرسال الرجاء .األطباء برج مستشفى في بك ًأه:\n${list
  }
if (session.current_step === "doctor_selected") {
const doctors = await listDoctors(supabase);
const idx = Number(message);
if (!Number.isInteger(idx) || idx < 1 || idx > doctors.length) {
return "صحيحة إجابة وإرسال المتاحة بالخيارات اللتزام الرجاء .طلبك فهم من أتمكن لم ،ًعذر.";
    }
const doctor = doctors[idx - 1];
const schedules = await getSchedulesForDoctor(supabase, doctor.id);
await touchSession(supabase, whatsappNumber, { current_step: schedules.length > 
if (schedules.length > 1) {
return "مسائية .2 صباحية .1 :الفترة اختيار يرجى ،فترتين في متاح الطبيب";
    }
await touchSession(supabase, whatsappNumber, {
current_step: "date_selected",
selected_doctor_id: doctor.id,
selected_schedule_id: schedules[^9_0].id,
selected_shift: schedules[^9_0].shift
    });
return "بصيغة التاريخ إرسال الرجاء YYYY-MM-DD.";
  }
if (session.current_step === "shift_selected") {
const shift = message === "1" ? "morning" : message === "2" ? "evening" : null;
if (!shift) return "صحيحة إجابة وإرسال المتاحة بالخيارات اللتزام الرجاء .طلبك فهم من أتمكن لم ،
const doctor = await getDoctor(supabase, session.selected_doctor_id!);
const schedules = await getSchedulesForDoctor(supabase, doctor.id);
const schedule = schedules.find((s: any) => s.shift === shift);
if (!schedule) return "الختيار لهذا متاحة فترة توجد ال.";
await touchSession(supabase, whatsappNumber, {
current_step: "date_selected",
selected_schedule_id: schedule.id,
selected_shift: shift
    });
return "بصيغة التاريخ إرسال الرجاء YYYY-MM-DD.";
  }
if (session.current_step === "date_selected") {
const bookingDate = message;
if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
return "صحيحة إجابة وإرسال المتاحة بالخيارات اللتزام الرجاء .طلبك فهم من أتمكن لم ،ًعذر.";
    }
const doctor = await getDoctor(supabase, session.selected_doctor_id!);
const { data: schedule } = await supabase.from("doctor_schedules").select("*").eq
const validation = await validateBooking(supabase, schedule, bookingDate, doctor
if (!validation.ok) return validation.msg;
await touchSession(supabase, whatsappNumber, { current_step: "name_selected", se
return "الحجز لتأكيد الرباعي المريض اسم كتابة الرجاء ،متسع يوجد";
  }
if (session.current_step === "name_selected") {
const patientName = message;
const bookingDate = session.selected_booking_date!;
const doctor = await getDoctor(supabase, session.selected_doctor_id!);
const { data: schedule } = await supabase.from("doctor_schedules").select("*").eq
const booking = await createAtomicBooking(supabase, {
doctorId: doctor.id,
scheduleId: schedule.id,
      patientName,
      whatsappNumber,
      bookingDate
    });
await supabase.from("notifications").insert([
      {
booking_id: booking.booking_id,
whatsapp_number: whatsappNumber,
notification_type: "confirmed",
scheduled_at: new Date().toISOString(),
status: "pending",
payload: {
patient_name: patientName,
doctor_name: booking.doctor_name,
booking_date: booking.booking_date,
shift: booking.shift
        }
      }
    ]);
await touchSession(supabase, whatsappNumber, { current_step: "confirmed", temp_
const deadline = dayjs().tz(TZ).add(2, "day").format("YYYY-MM-DD");
const dayName = formatArabicDay(getWeekdayAden(booking.booking_date));
const queue = queueCircle(booking.queue_number);
return `بنجاح الحجز تأكيد تم،
السم: ${patientName}
هو رقمك: ${queue}
الفترة: ${formatShift(booking.shift)}
هو موعدك: ( ${dayName} ) ( ${booking.booking_date} )
والعافية الصحة دوام لكم نتمنى.
(التاريخ هذا من يومين خالل التسجيل رسوم دفع بواسطة الحجز تأكيد يرجى${deadline}، ًوشكر ،ًالغي الحجز ر
  }
return "صحيحة إجابة وإرسال المتاحة بالخيارات اللتزام الرجاء .طلبك فهم من أتمكن لم ،ًعذر.";
}
5) Webhook route