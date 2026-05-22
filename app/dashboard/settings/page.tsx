import { createClient } from "@/lib/supabase/server";
export default async function SettingsPage() {
const supabase = await createClient();
const { data } = await supabase.from("whatsapp_settings").select("*").limit(1).may
return (
<div className="rounded-2xl bg-white p-4 shadow-sm">
<h2 className="mb-4 text-xl font-bold">واتساب إعدادات</h2>
<div className="grid gap-4 md:grid-cols-2">
<input className="rounded-xl border px-4 py-3" defaultValue={data?.api_token
<input className="rounded-xl border px-4 py-3" defaultValue={data?.phone_num
<input className="rounded-xl border px-4 py-3" defaultValue={data?.business_
<input className="rounded-xl border px-4 py-3" defaultValue={data?.meta_app_
</div>
<button className="mt-4 rounded-xl bg-teal-600 px-4 py-2 text-white">حفظ</butto
</div>
  );
}