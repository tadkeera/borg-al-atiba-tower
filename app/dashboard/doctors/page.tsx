import { createClient } from "@/lib/supabase/server";
export default async function DoctorsPage() {
const supabase = await createClient();
const { data: doctors } = await supabase.from("doctors").select("*").order("create
return (
<div className="rounded-2xl bg-white p-4 shadow-sm">
<div className="mb-4 flex items-center justify-between">
<h2 className="text-xl font-bold">األطباء إدارة</h2>
<button className="rounded-xl bg-teal-600 px-4 py-2 text-white">طبيب إضافة</bu
</div>
<table className="w-full divide-y divide-slate-100">
<thead>
<tr className="text-right text-sm text-slate-500">
<th className="p-3">السم</th>
<th className="p-3">التخصص</th>
<th className="p-3">الثاني األسبوع</th>
<th className="p-3">الهاتف رقم حد</th>
<th className="p-3">اإلجراءات</th>
</tr>
</thead>
<tbody>
          {doctors?.map((doctor: any) => (
<tr key={doctor.id} className="border-t">
<td className="p-3">{doctor.name}</td>
<td className="p-3">{doctor.speciality}</td>
<td className="p-3">{doctor.allow_second_week_booking ? "معّطل" : "مفّعل
<td className="p-3">{doctor.limit_two_patients_per_number ? "معّطل" : 
<td className="p-3 space-x-2 rtl:space-x-reverse">
<button className="rounded-lg bg-slate-100 px-3 py-1">تعديل</button>
<button className="rounded-lg bg-rose-100 px-3 py-1 text-rose-700">ف
</td>
</tr>
          ))}
</tbody>
</table>
</div>
  );
}