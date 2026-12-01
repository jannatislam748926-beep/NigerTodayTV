// src/app/expiring/page.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import SendReminderModal from "@/components/SendReminderModal";
import {
  LayoutDashboard,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  Search,
  MessageCircle,
  LogOut,
} from "lucide-react";

export default function ExpiringPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Reminder modal state
  const [isReminderOpen, setIsReminderOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const expiringList = [
    { id: "1", name: "John Smith", email: "john@email.com", initials: "JS", phone: "+1 555 012 3456", expires: "Oct 8", daysLeft: 3, category: "1-3" },
    { id: "2", name: "Michael Brown", email: "michael@email.com", initials: "MB", phone: "+1 555 013 7788", expires: "Oct 12", daysLeft: 7, category: "4-7" },
    { id: "3", name: "David Lee", email: "david@email.com", initials: "DL", phone: "+1 555 014 6621", expires: "Oct 15", daysLeft: 10, category: "8-10" },
    { id: "4", name: "Priya Das", email: "priya@email.com", initials: "PD", phone: "+1 555 016 8802", expires: "Oct 15", daysLeft: 10, category: "8-10" },
  ];

  const tabs = [
    { key: "all", label: "All", count: 4 },
    { key: "1-3", label: "1–3 days", count: 1 },
    { key: "4-7", label: "4–7 days", count: 1 },
    { key: "8-10", label: "8–10 days", count: 2 },
  ];

  const filteredList = expiringList.filter((c) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(searchQuery);

    if (activeTab === "all") return matchesSearch;
    return matchesSearch && c.category === activeTab;
  });

  const openReminder = (customer) => {
    setSelectedCustomer(customer);
    setIsReminderOpen(true);
  };

  const closeReminder = () => {
    setIsReminderOpen(false);
    setSelectedCustomer(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Left Sidebar */}


      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Expiring Soon</h1>
            <p className="text-xs text-slate-500 mt-0.5">4 subscriptions expire within the next 10 days</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search name, phone or email"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full lg:w-72 rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-xs shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                activeTab === tab.key
                  ? "bg-indigo-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {tab.label} <span className="ml-1 opacity-80 text-[10px]">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Table Section */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50/70 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Phone</th>
                  <th className="px-6 py-3.5">Expires</th>
                  <th className="px-6 py-3.5">Remaining</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredList.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                      No expiring customers found matching your search.
                    </td>
                  </tr>
                ) : (
                  filteredList.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0">
                            {c.initials}
                          </span>
                          <div>
                            <p className="font-bold text-slate-900">{c.name}</p>
                            <p className="text-[11px] text-slate-400">{c.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{c.phone}</td>
                      <td className="px-6 py-4 text-slate-600">{c.expires}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold">
                          {c.daysLeft} days left
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openReminder(c)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-100 transition"
                          >
                            <MessageCircle size={14} /> Send Reminder
                          </button>
                          <button
                            onClick={() => alert(`Renew subscription for ${c.name}`)}
                            className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                          >
                            Renew
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Send Reminder Modal */}
      <SendReminderModal
        isOpen={isReminderOpen}
        onClose={closeReminder}
        customerName={selectedCustomer?.name}
        customerPhone={selectedCustomer?.phone}
        expiryDays={selectedCustomer?.daysLeft}
        expiryDate={selectedCustomer ? `${selectedCustomer.expires}, 2026` : ""}
      />
    </div>
  );
}