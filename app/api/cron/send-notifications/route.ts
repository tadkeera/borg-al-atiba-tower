import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendTemplateMessage } from "@/lib/whatsapp/sendTemplateMessage";
export const runtime = "nodejs";
export async function GET() {
const supabase = await createClient();
const now = new Date().toISOString();
const { data: items, error } = await supabase
    .from("notifications")
    .select("*, bookings(*)")
    .eq("status", "pending")
    .lte("scheduled_at", now)
    .order("scheduled_at", { ascending: true })
    .limit(100);
if (error) return NextResponse.json({ ok: false, error: error.message }, { status
for (const n of items ?? []) {
try {
const booking: any = n.bookings;
const patientName = n.payload?.patient_name ?? booking?.patient_name ?? "";
const doctorName = n.payload?.doctor_name ?? "";
const templateName =
        n.notification_type === "reminder_24h" ? "booking_reminder_24h" :
        n.notification_type === "reminder_2h" ? "booking_reminder_2h" :
        n.notification_type === "payment_due" ? "payment_due_notice" :
        n.notification_type === "cancelled" ? "booking_cancelled" :
"booking_confirmed";
const result = await sendTemplateMessage({
to: n.whatsapp_number,
name: templateName,
languageCode: "ar",
components: [
          {
type: "body",
parameters: [
              { type: "text", text: patientName },
              { type: "text", text: doctorName }
            ]
          }
        ]
      });
await supabase
        .from("notifications")
        .update({
status: "sent",
sent_at: new Date().toISOString(),
provider_message_id: result?.messages?.[^9_0]?.id ?? null,
updated_at: new Date().toISOString()
        })
        .eq("id", n.id);
await supabase.from("webhook_logs").insert({
direction: "outbound",
source: "system",
payload: { notification_id: n.id, result },
status: "sent"
      });
    } catch (e: any) {
await supabase
        .from("notifications")
        .update({
retry_count: (n.retry_count ?? 0) + 1,
error_message: e.message ?? "unknown",
updated_at: new Date().toISOString()
        })
        .eq("id", n.id);
await supabase.from("webhook_logs").insert({
direction: "outbound",
source: "system",
payload: { notification_id: n.id },
status: "failed",
error_message: e.message ?? "unknown"
      });
    }
  }
return NextResponse.json({ ok: true, processed: items?.length ?? 0 });
}
7) Cron routes األخرى