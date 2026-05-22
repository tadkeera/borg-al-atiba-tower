import StatCard from "@/components/StatCard";
import { createClient } from "@/lib/supabase/server";
export default async function DashboardPage() {
const supabase = await createClient();
const [{ count: doctorsCount }, { count: bookingsCount }, { count: pendingCount }] 
    supabase.from("doctors").select("*", { count: "exact", head: true }),
    supabase.from("bookings").select("*", { count: "exact", head: true }),
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("payme
  ]);
return (
<div className="grid gap-4 md:grid-cols-3">
<StatCard title="األطباء إجمالي" value={String(doctorsCount ?? 0)} color="border-
<StatCard title="الحجوزات إجمالي" value={String(bookingsCount ?? 0)} color="borde
<StatCard title="الدفع قيد" value={String(pendingCount ?? 0)} color="border-ambe
</div>
  );
}