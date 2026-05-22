import Image from "next/image";
import { HOSPITAL_LOGO } from "@/src/utils/constants";
export default function Header() {
return (
<header className="flex items-center justify-between border-b bg-white px-4 py-3
<div className="flex items-center gap-3">
<Image
src={HOSPITAL_LOGO}
alt="األطباء برج مستشفى شعار"
width={64}
height={64}
className="h-16 w-16 object-contain"
priority
unoptimized
        />
<div>
<h1 className="text-lg font-bold text-slate-900">
الطباء برج مستشفى في التسجيل ادارة نظام
</h1>
<p className="text-sm text-slate-500">
            Doctors Tower Hospital Registration Management System
</p>
</div>
</div>
<div className="rounded-xl bg-teal-50 px-3 py-2 text-sm text-teal-700">
الحالي المستخدم
</div>
</header>
  );
}