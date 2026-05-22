import { createClient } from "@/lib/supabase/server";
export default async function ReportsPage() {
const supabase = await createClient();
const [{ count: paid }, { count: pending }, { count: cancelled }] = await Promise.a
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("payme
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("payme
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("payme
  ]);
const { data: notif } = await supabase
    .from("notifications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);
return (
<div className="space-y-4">
<div className="grid gap-4 md:grid-cols-3">
<div className="rounded-2xl bg-white p-4 shadow-sm">مدفوعة: {paid ?? 0}</div>
<div className="rounded-2xl bg-white p-4 shadow-sm">الدفع قيد: {pending ?? 0}<
<div className="rounded-2xl bg-white p-4 shadow-sm">ملغاة: {cancelled ?? 0}</d
</div>
<div className="rounded-2xl bg-white p-4 shadow-sm">
<h2 className="mb-4 text-xl font-bold">اإلشعارات آخر</h2>
<table className="w-full divide-y divide-slate-100">
<thead>
<tr className="text-right text-sm text-slate-500">
<th className="p-3">النوع</th>
<th className="p-3">الرقم</th>
<th className="p-3">الحالة</th>
<th className="p-3">الوقت</th>
</tr>
</thead>
<tbody>
            {notif?.map((n: any) => (
<tr key={n.id} className="border-t">
<td className="p-3">{n.notification_type}</td>
<td className="p-3">{n.whatsapp_number}</td>
<td className="p-3">{n.status}</td>
<td className="p-3">{n.scheduled_at}</td>
</tr>
            ))}
</tbody>
</table>
</div>
</div>
  );
}
10) Middleware and cron config