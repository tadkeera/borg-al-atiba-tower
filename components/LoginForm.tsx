"use client";
import Image from "next/image";
import { HOSPITAL_LOGO } from "@/src/utils/constants";
export default function LoginForm() {
return (
<div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
<div className="w-full max-w-md rounded-2xl border border-teal-100 bg-white p-
<div className="mb-6 flex flex-col items-center">
<Image
src={HOSPITAL_LOGO}
alt="المستشفى شعار"
width={112}
height={112}
className="h-28 w-28 object-contain"
priority
unoptimized
          />
<h1 className="mt-4 text-center text-2xl font-bold text-slate-900">
الطباء برج مستشفى في التسجيل ادارة نظام
</h1>
<p className="mt-2 text-center text-sm text-slate-500">
اإلداري للنظام آمن دخول تسجيل
</p>
</div>
<form className="space-y-4">
<div>
<label className="mb-2 block text-sm font-medium text-slate-700">المستخدم 
<input
defaultValue="123"
className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none"
placeholder="المستخدم اسم"
            />
</div>
<div>
<label className="mb-2 block text-sm font-medium text-slate-700">المرور لمة
<input
defaultValue="123"
type="password"
className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none"
placeholder="المرور كلمة"
            />
</div>
<button className="w-full rounded-xl bg-teal-600 px-4 py-3 font-medium text-white"
دخول
</button>
</form>
</div>
</div>
  );
}
مهمة مالحظة
استخدمت إذاnext/imageمعdata:image/...;base64,... ِأب ،توافق أعلى وأردتunoptimized .هو كما
استبدال يمكن ،الكامل التبسيط فّضلت لوImageبـ<img />الـ وسيعمل ،الدخول وصفحة الهيدر في Base64
]98[
]99[
]104[
 إضافية إعدادات أي بدون مباشرة.
تنسخها حتى واحد كامل مشروع ترتيب في السابقة الملفات لكل المجمعة النهائية النسخة اآلن لك أرسل ،تريد إذا
سابقة رسالة ألي رجوع بدون ملًفا ملًفا.
⁂
1. 1000629344.jpeg
2. https://supabase.com/blog/using-supabase-with-vercel
3. https://vercel.com/templates/next.js/supabase
4. https://dev.to/supabase/vercel-integration-and-nextjs-app-router-support-282g
5. https://developers.facebook.com/community/threads/611570411016094/
6. https://requex.me/guides/nextjs-webhook-handler
7. https://supabase.com/modules/cron
8. https://supabase.com/docs/guides/functions/schedule-functions
9. https://vercel.com/new/ai-sdk/templates/next.js/supabase
10. https://stackoverflow.com/questions/75422064/validate-x-hub-signature-256-meta-whatsapp-webhook-r
equest
11. https://dev.to/kanta13jp1/supabase-pgcron-complete-guide-automate-scheduled-jobs-in-postgresql-5dih
12. https://www.youtube.com/watch?v=v6UvgfSIjQ0
13. https://docs-b8tmkljqz-supabase.vercel.app/docs/guides/database/extensions/pgcron
14. https://supabase.com/docs/guides/troubleshooting/pgcron-debugging-guide-n1KTaz
15. https://www.reddit.com/r/Supabase/comments/192e7yv/using_a_supabase_function_with_the_builtin_cro
n/
16. https://supabase.com/blog/supabase-cron
17. https://github.com/compwright/x-hub-signature-middleware
18. https://docsbot.ai/prompts/business/arabic-delivery-app-design
19. https://github.com/supabase/supabase/issues/36936
20. https://www.agentskills.in/marketplace/@Mohamedgad1983/arabic-rtl-ui
21. 1000629344.jpeg
22. https://supabase.com/blog/supabase-is-now-compatible-with-nextjs-14
