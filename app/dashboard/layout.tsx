import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
export default function DashboardLayout({ children }: { children: React.ReactNode }) 
return (
<div className="min-h-screen bg-slate-50">
<Header />
<div className="flex">
<Sidebar />
<main className="flex-1 p-6">{children}</main>
</div>
<Footer />
</div>
  );
}
9) Pages