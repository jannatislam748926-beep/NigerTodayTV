// src/app/customers/[id]/page.jsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter, usePathname, useParams } from "next/navigation";
import RenewModal from "@/components/RenewModal";
import DeleteModal from "@/components/DeleteModal";
import SendReminderModal from "@/components/SendReminderModal";
import Toast from "@/components/Toast";
import { initialCustomers } from "@/data/mockData";
import {
  LayoutDashboard,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  ArrowLeft,
  Edit,
  Send,
  RotateCw,
  Phone,
  Mail,
  Trash2,
  CheckCircle,
  LogOut,
} from "lucide-react";

export default function CustomerDetailsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const customerId = params?.id;

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [showRenewModal, setShowRenewModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [toast, setToast] = useState(null);

  const customer = useMemo(() => {
    return (
      initialCustomers.find((c) => String(c.id) === String(customerId)) ||
      initialCustomers[0] || {
        id: "1",
        name: "John Smith",
        email: "john@email.com",
        phone: "+1 555 012 3456",
        startDate: "Jul 8, 2026",
        duration: "3 months",
        expiresOn: "Oct 8, 2026",
        status: "expiring",
        daysLeft: 3,
        daysAgo: null,
        initials: "JS",
      }
    );
  }, [customerId]);

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Customers", href: "/customers", icon: Users },
    {
      label: "Expiring",
      href: "/expiring",
      icon: Clock,
      badge: 0,
      badgeColor: "bg-orange-500",
    },
    {
      label: "Expired",
      href: "/expired",
      icon: AlertTriangle,
      badge: 0,
      badgeColor: "bg-red-500",
    },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  const handleRenewSuccess = (newExpiryDate) => {
    setShowRenewModal(false);
    setToast({
      title: "Subscription renewed",
      message: `${customer.name} · new expiry ${newExpiryDate || "Jan 8, 2027"}`,
    });
  };

  const handleDelete = () => {
    // TODO: ekhane tomar delete API call korba
    setIsDeleteOpen(false);
    setToast({
      title: "Customer deleted",
      message: `${customer.name} has been removed`,
    });
    router.push("/customers");
  };

  const initials =
    customer.initials ||
    customer.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ||
    "CU";

  const statusLabel =
    customer.status === "expiring"
      ? `- Expiring : ${customer.daysLeft ?? 3} days left`
      : customer.status === "expired"
      ? `- Expired : ${customer.daysAgo ?? 0} days ago`
      : "- Active";

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col bg-[#EEF1FF] p-4 md:flex">
        <div className="mb-8 px-2 pt-2">
          <img src="/biglogo.svg" alt="Nigertoday TV" className="h-20 w-auto" />
        </div>

        <nav className="flex flex-1 flex-col gap-1.5">
          {navItems.map(({ label, href, icon: Icon, badge, badgeColor }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  active
                    ? "bg-indigo-600 font-medium text-white"
                    : "text-slate-400 hover:bg-white/60 hover:text-slate-600"
                }`}
              >
                <Icon size={16} />
                <span>{label}</span>
                {badge > 0 && (
                  <span
                    className={`ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold text-white ${badgeColor}`}
                  >
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 px-1 pt-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-semibold text-indigo-600">
            AO
          </div>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-sm font-medium text-slate-700">
              Alex Owner
            </div>
            <div className="truncate text-xs text-slate-400">Business owner</div>
          </div>
          <Link
            href="/login"
            aria-label="Log out"
            className="text-slate-400 hover:text-slate-600"
          >
            <LogOut size={16} />
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-10">
        <Link
          href="/customers"
          className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:underline"
        >
          <ArrowLeft size={14} /> Customers
        </Link>

        {/* Customer Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-lg font-extrabold text-indigo-600">
              {initials}
            </span>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-900">
                  {customer.name}
                </h1>
                <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-700">
                  {statusLabel}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Customer since {customer.startDate || "Apr 8, 2026"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Edit size={14} /> Edit
            </button>
            <button
              type="button"
              onClick={() => setShowReminderModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Send size={14} /> Send Reminder
            </button>
            <button
              type="button"
              onClick={() => setShowRenewModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              <RotateCw size={14} /> Renew Subscription
            </button>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Subscription Progress Card */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Subscription
              </h2>
              <p className="text-[11px] text-slate-400">Current plan details</p>

              <div className="pt-2">
                <h3 className="text-3xl font-extrabold text-amber-600">
                  {customer.daysLeft ? `${customer.daysLeft} days left` : "Active"}
                </h3>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[85%] rounded-full bg-amber-500" />
                </div>
                <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                  <span>{customer.startDate || "Jul 8, 2026"}</span>
                  <span>Expires {customer.expiresOn || "Oct 8, 2026"}</span>
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-4 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Start date</span>
                  <span className="font-bold text-slate-900">
                    {customer.startDate || "Jul 8, 2026"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Duration</span>
                  <span className="font-bold text-slate-900">
                    {customer.duration || "3 months"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Expiration date</span>
                  <span className="font-bold text-slate-900">
                    {customer.expiresOn || "Oct 8, 2026"}
                  </span>
                </div>
              </div>
            </div>

            {/* Renewal History */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Renewal history
              </h2>
              <p className="text-[11px] text-slate-400">
                Every time this subscription was renewed
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <CheckCircle size={18} className="shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Renewed for {customer.duration || "3 months"}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {customer.startDate || "Jul 8, 2026"} →{" "}
                      {customer.expiresOn || "Oct 8, 2026"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                  <CheckCircle size={18} className="shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      First subscription · {customer.duration || "3 months"}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      Apr 8, 2026 → Jul 8, 2026
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar Info */}
          <div className="space-y-6">
            {/* Contact */}
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Contact
              </h2>
              <div className="space-y-3 text-xs">
                <div className="flex items-center gap-3 text-slate-700">
                  <Phone size={16} className="text-slate-400" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-700">
                  <Mail size={16} className="text-slate-400" />
                  <span>{customer.email}</span>
                </div>
              </div>
            </div>

            {/* Delete Customer */}
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Delete customer
              </h2>
              <p className="text-[11px] text-slate-500">
                Removes this customer and their subscription records. This cannot
                be undone.
              </p>
              <button
                type="button"
                onClick={() => setIsDeleteOpen(true)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={14} /> Delete customer
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Send Reminder Modal */}
      <SendReminderModal
        isOpen={showReminderModal}
        onClose={() => setShowReminderModal(false)}
        customerName={customer.name}
        customerPhone={customer.phone}
        expiryDays={customer.daysLeft ?? 3}
      />

      {/* Renew Subscription Modal */}
      <RenewModal
        isOpen={showRenewModal}
        onClose={() => setShowRenewModal(false)}
        customerName={customer.name}
        onSuccess={handleRenewSuccess}
      />

      {/* Delete Customer Modal */}
      <DeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        customerName={customer.name}
        onDelete={handleDelete}
      />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}