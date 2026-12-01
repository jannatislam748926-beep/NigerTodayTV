// src/app/(dashboard)/layout.js
import Sidebar from "@/components/common/Sidebar";
export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#F8F9FC] text-slate-900">
      <Sidebar />
      <main className="flex-1 min-w-0 p-6">{children}</main>
    </div>
  );
}