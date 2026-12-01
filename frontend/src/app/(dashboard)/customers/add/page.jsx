// src/app/(dashboard)/customers/add/page.jsx
"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  LogOut,
  ArrowLeft,
  User,
  Phone,
  Mail,
  Calendar,
  Check,
  X,
} from "lucide-react";

const DURATIONS = [3, 6, 12];

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Expiring", href: "/expiring", icon: Clock, badge: 4, badgeColor: "bg-orange-500" },
  { label: "Expired", href: "/expired", icon: AlertTriangle, badge: 2, badgeColor: "bg-red-500" },
  { label: "Settings", href: "/settings", icon: Settings },
];

// ---------- হেলপার ফাংশন ----------
function toInputDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseInputDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatLongDate(date) {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function daysBetween(from, to) {
  return Math.ceil((to - from) / 86400000);
}

// ---------- পেজ ----------
export default function AddCustomerPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [startDate, setStartDate] = useState(() => toInputDate(new Date()));
  const [duration, setDuration] = useState(3);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState(null); // { type: "error" | "success", title, message }

  const showToast = useCallback((type, title, message) => {
    setToast({ type, title, message });
    setTimeout(() => setToast(null), 4000);
  }, []);

  // স্বয়ংক্রিয়ভাবে expiry হিসাব
  const summary = useMemo(() => {
    const start = parseInputDate(startDate);
    const expiry = addMonths(start, duration);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const daysLeft = daysBetween(today, expiry);

    let status = "active";
    if (daysLeft < 0) status = "expired";
    else if (daysLeft <= 30) status = "expiring";

    return { start, expiry, daysLeft, status };
  }, [startDate, duration]);

  const errors = {
    name: !name.trim(),
    phone: !phone.trim(),
    email: !/^\S+@\S+\.\S+$/.test(email),
  };
  const hasErrors = errors.name || errors.phone || errors.email;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (hasErrors) {
      showToast("error", "Could not save customer", "Please check the details and try again.");
      return;
    }

    const newCustomer = {
      id: String(Date.now()),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      startDate: formatDate(summary.start),
      duration: `${duration} mo`,
      expiresOn: formatDate(summary.expiry),
      status: summary.status,
      daysLeft: summary.status === "expiring" ? summary.daysLeft : null,
      daysAgo: summary.status === "expired" ? Math.abs(summary.daysLeft) : null,
      initials: getInitials(name),
    };

    // TODO: এখানে API কল বা স্টোরে সেভ করুন
    console.log("New customer:", newCustomer);

    showToast("success", "Customer added", `${newCustomer.name} has been saved.`);
    setTimeout(() => router.push("/customers"), 1200);
  };

  const statusBadge = {
    active: {
      cls: "bg-green-100 text-green-700",
      text: `Active · ${summary.daysLeft} days left`,
    },
    expiring: {
      cls: "bg-amber-100 text-amber-700",
      text: `Expiring · ${summary.daysLeft} days left`,
    },
    expired: {
      cls: "bg-red-100 text-red-600",
      text: "Expired",
    },
  }[summary.status];

  const inputBase =
    "w-full rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-500";

  return (
    <div className="flex min-h-screen bg-[#F8F9FC] text-slate-900">
      {/* Sidebar */}


      {/* Main */}
      <main className="flex-1 p-8">
        <Link
          href="/customers"
          className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-indigo-600 hover:text-indigo-800"
        >
          <ArrowLeft size={14} />
          Customers
        </Link>

        <h1 className="text-3xl font-bold">Add Customer</h1>
        <p className="mt-1 text-xs text-slate-500">
          Save a customer and their subscription. The expiry date is worked out for you.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"
        >
          {/* বাম কার্ড */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-base font-semibold">Customer information</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Full name
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Sarah Khan"
                    className={`${inputBase} ${
                      submitted && errors.name ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                </div>
                {submitted && errors.name && (
                  <p className="mt-1 text-[11px] text-red-500">Enter the customer&apos;s full name.</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Phone number
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 019 2210"
                    className={`${inputBase} ${
                      submitted && errors.phone ? "border-red-400" : "border-slate-200"
                    }`}
                  />
                </div>
                {submitted && errors.phone && (
                  <p className="mt-1 text-[11px] text-red-500">Enter a phone number.</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-700">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sarah@email.com"
                  className={`${inputBase} ${
                    submitted && errors.email ? "border-red-400" : "border-slate-200"
                  }`}
                />
              </div>
              {submitted && errors.email && (
                <p className="mt-1 text-[11px] text-red-500">Enter a valid email address.</p>
              )}
            </div>

            <hr className="my-6 border-slate-200" />

            <h2 className="mb-5 text-base font-semibold">Subscription</h2>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Subscription start date
              </label>
              <div className="relative">
                <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => e.target.value && setStartDate(e.target.value)}
                  className={`${inputBase} border-slate-200`}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-700">
                Subscription duration
              </label>
              <div className="grid gap-3 sm:grid-cols-3">
                {DURATIONS.map((m) => {
                  const selected = duration === m;
                  const ends = addMonths(summary.start, m);
                  return (
                    <label
                      key={m}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 ${
                        selected
                          ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="duration"
                        value={m}
                        checked={selected}
                        onChange={() => setDuration(m)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                          selected ? "border-indigo-600" : "border-slate-400"
                        }`}
                      >
                        {selected && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />}
                      </span>
                      <span className="leading-tight">
                        <span className="block text-[13px] font-medium">{m} months</span>
                        <span className="block text-[11px] text-slate-500">
                          Ends {formatDate(ends)}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Link
                href="/customers"
                className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <Check size={14} />
                Add Customer
              </button>
            </div>
          </div>

          {/* ডান কার্ড: Subscription summary */}
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-base font-semibold">Subscription summary</h2>

            <div className="space-y-3 text-[13px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Start date</span>
                <span className="font-medium">{formatDate(summary.start)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Duration</span>
                <span className="font-medium">{duration} months</span>
              </div>
            </div>

            <div className="my-4 rounded-lg bg-[#EEF1FF] p-4">
              <div className="text-[11px] text-indigo-600">Expiration date</div>
              <div className="mt-1 text-2xl font-bold text-indigo-700">
                {formatLongDate(summary.expiry).replace(/^\w+/, (m) => m.slice(0, 3))}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">Calculated automatically</div>
            </div>

            <div className="flex items-center justify-between text-[13px]">
              <span className="text-slate-500">Status after saving</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${statusBadge.cls}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {statusBadge.text}
              </span>
            </div>
          </aside>
        </form>
      </main>

      {/* Toast (error / success) */}
      {toast && (
        <div
          role="alert"
          className={`fixed right-6 top-6 z-50 flex w-80 items-start gap-3 rounded-xl border bg-white p-3.5 shadow-lg ${
            toast.type === "error" ? "border-red-400" : "border-green-400"
          }`}
        >
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              toast.type === "error" ? "bg-red-50 text-red-500" : "bg-green-50 text-green-600"
            }`}
          >
            {toast.type === "error" ? <AlertTriangle size={16} /> : <Check size={16} />}
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="text-[13px] font-medium">{toast.title}</div>
            <div className="mt-0.5 text-[11px] text-slate-500">{toast.message}</div>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close"
            className="text-slate-400 hover:text-slate-600"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}