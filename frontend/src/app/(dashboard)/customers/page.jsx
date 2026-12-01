// src/app/(dashboard)/customers/page.jsx
"use client";

import { usePathname } from "next/navigation";
import { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import Toast from "@/components/Toast";
import SendReminderModal from "@/components/SendReminderModal";
import { initialCustomers } from "@/data/mockData";
import {
  LayoutDashboard,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  Search,
  LogOut,
  Plus,
} from "lucide-react";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "expiring", label: "Expiring soon" },
  { key: "expired", label: "Expired" },
];

const STATUS_STYLES = {
  active: "bg-green-100 text-green-700",
  expiring: "bg-amber-100 text-amber-700",
  expired: "bg-red-100 text-red-600",
};

function statusText(c) {
  if (c.status === "expiring") return `${c.daysLeft} days left`;
  if (c.status === "expired") return `${c.daysAgo} days ago`;
  return "Active";
}

// "Oct 8, 2026" -> "Oct 8" (পরের বছরের তারিখে বছর থাকবে)
function shortDate(date) {
  if (!date) return "";
  return date.replace(", 2026", "");
}

function getNextExpiryDate(currentExpiry, durationStr) {
  const parsed = Date.parse(currentExpiry);
  const baseDate = Number.isNaN(parsed) ? new Date() : new Date(parsed);
  const monthsMatch = String(durationStr || "3").match(/\d+/);
  const monthsToAdd = monthsMatch ? Number(monthsMatch[0]) : 3;

  const nextDate = new Date(baseDate);
  nextDate.setMonth(nextDate.getMonth() + monthsToAdd);

  return nextDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function CustomersPage() {
  const pathname = usePathname();
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [reminderCustomer, setReminderCustomer] = useState(null);

  const showToast = useCallback((title, message = "") => {
    setToast({ title, message });
  }, []);

  const closeToast = useCallback(() => setToast(null), []);

  const counts = useMemo(
    () => ({
      all: customers.length,
      active: customers.filter((c) => c.status === "active").length,
      expiring: customers.filter((c) => c.status === "expiring").length,
      expired: customers.filter((c) => c.status === "expired").length,
    }),
    [customers]
  );

  const filteredCustomers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q);
      const matchStatus = statusFilter === "all" || c.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [customers, search, statusFilter]);

  const openReminder = useCallback((customer) => {
    setReminderCustomer(customer);
  }, []);

  const closeReminder = useCallback(() => {
    setReminderCustomer(null);
  }, []);

  const handleSendReminder = useCallback(() => {
    if (reminderCustomer) {
      showToast(
        "Reminder sent",
        `${reminderCustomer.name} · ${reminderCustomer.phone}`
      );
    }
    setReminderCustomer(null);
  }, [reminderCustomer, showToast]);

  const handleRenew = useCallback(
    (customer) => {
      const nextExpiry = getNextExpiryDate(customer.expiresOn, customer.duration);

      setCustomers((prev) =>
        prev.map((c) =>
          c.id === customer.id
            ? {
                ...c,
                status: "active",
                daysLeft: null,
                daysAgo: null,
                expiresOn: nextExpiry,
              }
            : c
        )
      );

      showToast(
        "Subscription renewed",
        `${customer.name} · new expiry ${nextExpiry}`
      );
    },
    [showToast]
  );

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Customers", href: "/customers", icon: Users },
    {
      label: "Expiring",
      href: "/expiring",
      icon: Clock,
      badge: counts.expiring,
      badgeColor: "bg-orange-500",
    },
    {
      label: "Expired",
      href: "/expired",
      icon: AlertTriangle,
      badge: counts.expired,
      badgeColor: "bg-red-500",
    },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8F9FC] text-slate-900">
      {/* Sidebar */}
 

      {/* Main */}
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Customers</h1>
            <p className="mt-1 text-xs text-slate-500">
              {counts.all} customers · Manage subscriptions and renewals
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search name, phone or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-indigo-500"
              />
            </div>
            <Link
              href="/customers/add"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <Plus size={14} />
              Add Customer
            </Link>
          </div>
        </div>

        {/* Filter pills */}
        <div className="mb-5 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const selected = statusFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setStatusFilter(f.key)}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  selected
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {f.label}
                <span
                  className={`text-[11px] ${
                    selected ? "text-indigo-100" : "text-slate-400"
                  }`}
                >
                  {counts[f.key]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-slate-100/70 text-[11px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-3 py-3 font-medium">Phone</th>
                  <th className="px-3 py-3 font-medium">Start date</th>
                  <th className="px-3 py-3 font-medium">Duration</th>
                  <th className="px-3 py-3 font-medium">Expires</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((c) => {
                  const isExpired = c.status === "expired";

                  const messageBtn = (
                    <button
                      key="message"
                      onClick={() => openReminder(c)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                        isExpired
                          ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                      }`}
                    >
                      Message
                    </button>
                  );

                  const renewBtn = (
                    <button
                      key="renew"
                      onClick={() => handleRenew(c)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                        isExpired
                          ? "bg-indigo-600 text-white hover:bg-indigo-700"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      Renew
                    </button>
                  );

                  return (
                    <tr key={c.id} className="border-t border-slate-100">
                      <td className="px-5 py-3">
                        <Link
                          href={`/customers/${c.id}`}
                          className="group flex items-center gap-3"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
                            {c.initials}
                          </div>
                          <div className="leading-tight">
                            <div className="text-[13px] font-semibold text-slate-900 group-hover:text-indigo-600 group-hover:underline">
                              {c.name}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {c.email}
                            </div>
                          </div>
                        </Link>
                      </td>
                      <td className="px-3 py-3 text-slate-700">{c.phone}</td>
                      <td className="px-3 py-3 text-slate-600">{c.startDate}</td>
                      <td className="px-3 py-3 text-slate-600">{c.duration}</td>
                      <td className="px-3 py-3 text-slate-600">
                        {shortDate(c.expiresOn)}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                            STATUS_STYLES[c.status]
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {statusText(c)}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex gap-2">
                          {isExpired
                            ? [renewBtn, messageBtn]
                            : [messageBtn, renewBtn]}
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {filteredCustomers.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-slate-500"
                    >
                      No customers match your search. Try a different name or
                      filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {reminderCustomer && (
        <SendReminderModal
          customer={reminderCustomer}
          onClose={closeReminder}
          onSend={handleSendReminder}
        />
      )}

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}