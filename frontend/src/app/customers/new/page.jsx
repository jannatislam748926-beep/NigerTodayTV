// src/app/customers/new/page.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Clock, 
  AlertTriangle, 
  Settings, 
  ArrowLeft, 
  User, 
  Phone, 
  Mail, 
  Calendar,
  LogOut 
} from "lucide-react";

export default function AddCustomerPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [startDate, setStartDate] = useState("2026-10-05");
  const [duration, setDuration] = useState("3");

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Left Sidebar */}
      <aside className="w-64 bg-slate-50 border-r border-slate-200 flex flex-col justify-between p-6 hidden lg:flex">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <img src="/logoicon.png" alt="Logo" className="w-10 h-10 object-contain" />
            <span className="font-bold text-xl tracking-tight text-slate-900">Nigertoday</span>
          </div>

          <nav className="space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 font-medium text-sm transition">
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link href="/customers" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 text-white font-medium text-sm shadow-sm">
              <Users size={18} /> Customers
            </Link>
            <Link href="/expiring" className="flex items-center justify-between px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 font-medium text-sm transition">
              <span className="flex items-center gap-3"><Clock size={18} /> Expiring</span>
              <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">4</span>
            </Link>
            <Link href="/expired" className="flex items-center justify-between px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 font-medium text-sm transition">
              <span className="flex items-center gap-3"><AlertTriangle size={18} /> Expired</span>
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">2</span>
            </Link>
            <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-100 font-medium text-sm transition">
              <Settings size={18} /> Settings
            </Link>
          </nav>
        </div>

        <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
              AO
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Alex Owner</p>
              <p className="text-[11px] text-slate-500">Business owner</p>
            </div>
          </div>
          <Link href="/login" className="text-slate-400 hover:text-slate-600 transition">
            <LogOut size={18} />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <Link href="/customers" className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:underline mb-4">
          <ArrowLeft size={14} /> Customers
        </Link>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Add Customer</h1>
        <p className="text-xs text-slate-500 mb-8">Save a customer and their subscription. The expiry date is worked out for you.</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Form Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Customer Information */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Customer information</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Sarah Khan" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="+1 555 019 2210" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="email" 
                    placeholder="sarah@email.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Subscription Section */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Subscription</h2>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Subscription start date</label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-2">Subscription duration</label>
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    type="button"
                    onClick={() => setDuration("3")}
                    className={`p-3 rounded-xl border text-left transition ${duration === "3" ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600" : "border-slate-200 hover:bg-slate-50"}`}
                  >
                    <p className="text-xs font-bold text-slate-900">3 months</p>
                    <p className="text-[10px] text-slate-500">Ends Jan 5, 2027</p>
                  </button>

                  <button 
                    type="button"
                    onClick={() => setDuration("6")}
                    className={`p-3 rounded-xl border text-left transition ${duration === "6" ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600" : "border-slate-200 hover:bg-slate-50"}`}
                  >
                    <p className="text-xs font-bold text-slate-900">6 months</p>
                    <p className="text-[10px] text-slate-500">Ends Apr 5, 2027</p>
                  </button>

                  <button 
                    type="button"
                    onClick={() => setDuration("12")}
                    className={`p-3 rounded-xl border text-left transition ${duration === "12" ? "border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600" : "border-slate-200 hover:bg-slate-50"}`}
                  >
                    <p className="text-xs font-bold text-slate-900">12 months</p>
                    <p className="text-[10px] text-slate-500">Ends Oct 5, 2027</p>
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => router.push('/customers')}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    alert("Customer Added Successfully!");
                    router.push('/customers');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-xs font-semibold text-white hover:bg-indigo-700 transition"
                >
                  ✓ Add Customer
                </button>
              </div>
            </div>
          </div>

          {/* Right Summary Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit space-y-4">
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Subscription summary</h2>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Start date</span>
                <span className="font-semibold text-slate-900">Oct 5, 2026</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Duration</span>
                <span className="font-semibold text-slate-900">{duration} months</span>
              </div>

              <div className="bg-indigo-50/70 p-4 rounded-xl border border-indigo-100 text-center space-y-1 my-4">
                <p className="text-[10px] text-indigo-500 uppercase font-bold tracking-wider">Expiration date</p>
                <p className="text-lg font-extrabold text-indigo-700">Jan 5, 2027</p>
                <p className="text-[10px] text-indigo-400">Calculated automatically</p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-slate-500">Status after saving</span>
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  + Active · 92 days left
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}