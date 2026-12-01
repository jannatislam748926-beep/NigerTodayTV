// src/app/settings/page.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import PasswordModal from "@/components/PasswordModal";
import {
  LayoutDashboard,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  Lock,
  LogOut,
} from "lucide-react";

export default function SettingsPage() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [name, setName] = useState("Alex Owner");
  const [email, setEmail] = useState("owner@email.com");
  const [remind7, setRemind7] = useState(true);
  const [remind3, setRemind3] = useState(true);
  const [remind1, setRemind1] = useState(true);

  const handleSaveChanges = (e) => {
    e.preventDefault();
    alert("Account settings updated successfully!");
  };

  const handlePasswordUpdate = async ({ currentPassword, newPassword }) => {
    // এখানে আপনার API call বসান, যেমন:
    // await fetch("/api/change-password", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ currentPassword, newPassword }),
    // });
    console.log("Password updated successfully!");
  };

  const reminders = [
    { label: "Remind me 7 days before expiry", value: remind7, set: setRemind7 },
    { label: "Remind me 3 days before expiry", value: remind3, set: setRemind3 },
    { label: "Remind me 1 day before expiry", value: remind1, set: setRemind1 },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Left Sidebar */}


      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* Top Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Settings</h1>
          <p className="text-xs text-slate-500 mt-0.5">Manage your account and password.</p>
        </div>

        <div className="max-w-3xl space-y-6">
          {/* Account Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-4">Account</h2>
            <form onSubmit={handleSaveChanges} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>

          {/* Password Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 mb-0.5">Password</h2>
              <p className="text-xs text-slate-500">Use a strong password that only you know.</p>
            </div>
            <button
              type="button"
              onClick={() => setIsPasswordModalOpen(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-sm shrink-0"
            >
              <Lock size={14} /> Change password
            </button>
          </div>

          {/* Reminder Settings Section */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Reminder settings</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Choose when a customer shows up as "Expiring soon".
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                Optional
              </span>
            </div>

            <div className="space-y-4">
              {reminders.map((r) => (
                <div key={r.label} className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-700">{r.label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={r.value}
                    onClick={() => r.set(!r.value)}
                    className={`w-11 h-6 flex items-center rounded-full p-1 transition ${
                      r.value ? "bg-indigo-600 justify-end" : "bg-slate-300 justify-start"
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-md"></div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Password Modal */}
      <PasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onUpdate={handlePasswordUpdate}
      />
    </div>
  );
}