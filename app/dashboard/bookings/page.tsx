import { createClient } from "@/lib/supabase/server";
export default async function BookingsPage() {
const supabase = await createClient();
const { data } = await supabase.from("bookings").select("*, doctors(name)").order
return (
<div className="rounded-2xl bg-white p-4 shadow-sm">
<h2 className="mb-4 text-xl font-bold">الحجوزات</h2>
<table className="w-full divide-y divide-slate-100">
<thead>
<tr className="text-right text-sm text-slate-500">
<th className="p-3">المريض</th>
<th className="p-3">الطبيب</th>
<th className="p-3">التاريخ</th>
<th className="p-3">الفترة</th>
<th className="p-3">الدور رقم</th>
<th className="p-3">الدفع</th>
</tr>
</thead>
<tbody>
          {data?.map((row: any) => (
<tr key={row.id} className="border-t">
<td className="p-3">{row.patient_name}</td>
<td className="p-3">{row.doctors?.name}</td>
<td className="p-3">{row.booking_date}</td>
<td className="p-3">{row.shift === "morning" ? "مسائية" : "صباحية"}</td>
<td className="p-3">{row.queue_number}</td>
<td className="p-3">{row.payment_status}</td>
</tr>
          ))}
</tbody>
</table>
</div>
  );
}