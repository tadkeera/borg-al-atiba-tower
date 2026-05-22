import { createClient } from "@/lib/supabase/server";
export default async function SchedulesPage() {
const supabase = await createClient();
const { data } = await supabase.from("doctor_schedules").select("*, doctors(name)"
return (
<div className="rounded-2xl bg-white p-4 shadow-sm">
<div className="mb-4 flex items-center justify-between">
<h2 className="text-xl font-bold">الجداول إدارة</h2>
</div>
<table className="w-full divide-y divide-slate-100">
<thead>
<tr className="text-right text-sm text-slate-500">
<th className="p-3">الطبيب</th>
<th className="p-3">اليوم</th>
<th className="p-3">الفترة</th>
<th className="p-3">السعة</th>
<th className="p-3">المتاح</th>
<th className="p-3">اإلجراء</th>
</tr>
</thead>
<tbody>
          {data?.map((row: any) => (
<tr key={row.id} className="border-t">
<td className="p-3">{row.doctors?.name}</td>
<td className="p-3">{row.weekday}</td>
<td className="p-3">{row.shift === "morning" ? "مسائية" : "صباحية"}</td>
<td className="p-3">{row.max_capacity}</td>
<td className="p-3">{row.available_capacity}</td>
<td className="p-3">
<button className="rounded-lg bg-teal-600 px-3 py-1 text-white">تعديل<
</td>
</tr>
          ))}
</tbody>
</table>
</div>
  );
}