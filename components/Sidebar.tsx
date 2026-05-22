export default function Sidebar() {
const items = ["التقارير" ,"اإلعدادات" ,"الحجوزات" ,"الجداول" ,"األطباء" ,"الرئيسية"];
return (
<aside className="min-h-screen w-64 bg-slate-900 p-4 text-white">
<div className="mb-6 text-xl font-bold text-teal-400">القائمة</div>
<nav className="space-y-2">
        {items.map((item) => (
<div
key={item}
className="rounded-xl px-3 py-2 text-sm transition hover:bg-teal-600/20 h
          >
            {item}
</div>
        ))}
</nav>
</aside>
  );
}