// src/app/dashboard/page.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  Clock, 
  AlertTriangle, 
  Settings, 
  Search, 
  Plus, 
  MessageCircle, 
  LogOut 
} from "lucide-react";

export default function DashboardPage() {
  const [q, setQ] = useState("");
  const [reminderCustomer, setReminderCustomer] = useState(null);

  // Mock data matching the screenshot
  const expiringCustomers = [
    { id: "1", name: "John Smith", initials: "JS", expires: "Oct 8", days: "3 days left", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { id: "2", name: "Michael Brown", initials: "MB", expires: "Oct 12", days: "7 days left", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { id: "3", name: "David Lee", initials: "DL", expires: "Oct 15", days: "10 days left", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { id: "4", name: "Priya Das", initials: "PD", expires: "Oct 15", days: "10 days left", color: "bg-amber-50 text-amber-700 border-amber-200" },
  ];

  const expiredCustomers = [
    { id: "1", name: "Robert Hall", initials: "RH", time: "Expired 2 days ago" },
    { id: "2", name: "James Cole", initials: "JC", time: "Expired 5 days ago" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Left Sidebar */}


      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
            <p className="text-xs text-slate-500 mt-0.5">Monday, October 5, 2026 · Here is who needs your attention today</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search name, phone or email"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full lg:w-72 rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <Link
              href="/customers/new"
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition shrink-0"
            >
              <Plus size={16} /> Add Customer
            </Link>
          </div>
        </div>

        {/* Attention Banner */}
        <div className="mb-6 flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/80 px-5 py-3.5 shadow-sm">
          <div className="flex items-center gap-3">
            <AlertTriangle size={18} className="text-amber-600 shrink-0" />
            <p className="text-xs lg:text-sm text-amber-900 font-medium">
              6 customers need your attention — 4 expire within 10 days and 2 have already expired.
            </p>
          </div>
          <Link
            href="/expiring"
            className="rounded-lg border border-amber-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition shrink-0"
          >
            Review now
          </Link>
        </div>

        {/* Stat Cards Grid */}
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-slate-500 text-xs font-semibold">
              <Users size={16} /> Total customers
            </div>
            <p className="text-3xl font-extrabold text-slate-900">30</p>
            <p className="mt-1 text-[11px] text-slate-400">All saved customers</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-emerald-600 text-xs font-semibold">
              <span className="w-6 h-6 rounded-md bg-emerald-50 flex items-center justify-center">✓</span> Active
            </div>
            <p className="text-3xl font-extrabold text-emerald-600">24</p>
            <p className="mt-1 text-[11px] text-slate-400">More than 10 days left</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-amber-600 text-xs font-semibold">
              <Clock size={16} /> Expiring soon
            </div>
            <p className="text-3xl font-extrabold text-amber-600">4</p>
            <p className="mt-1 text-[11px] text-slate-400">Within the next 10 days</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-red-600 text-xs font-semibold">
              <AlertTriangle size={16} /> Expired
            </div>
            <p className="text-3xl font-extrabold text-red-600">2</p>
            <p className="mt-1 text-[11px] text-slate-400">Follow up to renew</p>
          </div>
        </div>

        {/* Bottom Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Expiring Soon Table Section */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2 overflow-hidden">
            <div className="px-6 pt-5 pb-3">
              <h2 className="text-sm font-bold text-slate-900">Expiring Soon</h2>
              <p className="text-[11px] text-slate-400">Sorted by days left</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/70 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-y border-slate-100">
                  <tr>
                    <th className="px-6 py-3">Customer</th>
                    <th className="px-6 py-3">Expires</th>
                    <th className="px-6 py-3">Remaining</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {expiringCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-3.5 font-medium text-slate-900 flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                          {c.initials}
                        </span>
                        {c.name}
                      </td>
                      <td className="px-6 py-3.5 text-slate-600">{c.expires}</td>
                      <td className="px-6 py-3.5">
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold border ${c.color}`}>
                          {c.days}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          onClick={() => setReminderCustomer(c.name)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
                        >
                          <MessageCircle size={14} /> Send Reminder
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recently Expired Section */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Recently Expired</h2>
              <p className="text-[11px] text-slate-400 mb-4">Renew or follow up</p>

              <div className="space-y-4">
                {expiredCustomers.map((c) => (
                  <div key={c.id} className="flex items-center justify-between pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs">
                        {c.initials}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{c.name}</p>
                        <p className="text-[10px] text-red-600 font-medium">{c.time}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => alert(`Message sent to ${c.name}`)}
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
                    >
                      Message
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <Link href="/expired" className="text-xs font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1">
                View all expired →
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Reminder Popup Modal */}
      {reminderCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Send Reminder</h3>
            <p className="text-xs text-slate-500 mb-4">Customer: <span className="font-semibold text-slate-800">{reminderCustomer}</span></p>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 mb-4 text-xs text-slate-700">
              Hello {reminderCustomer}, your subscription is expiring soon. Please renew your plan to maintain uninterrupted service.
            </div>

            <div className="flex justify-end gap-2">
              <button 
                onClick={() => setReminderCustomer(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  alert(`Reminder sent successfully to ${reminderCustomer}!`);
                  setReminderCustomer(null);
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}