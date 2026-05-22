import "./globals.css";
import type { Metadata } from "next";
import { Cairo } from "next/font/google";
const cairo = Cairo({
subsets: ["arabic", "latin"],
variable: "--font-cairo"
});
export const metadata: Metadata = {
title: "الطباء برج مستشفى في التسجيل ادارة نظام",
description: "Doctors Tower Hospital Registration Management System"
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="ar" dir="rtl" className={cairo.variable}>
<body className="bg-slate-50 text-slate-900">{children}</body>
</html>
  );
}