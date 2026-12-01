// src/components/common/Sidebar.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Clock,
  AlertTriangle,
  Settings,
  LogOut,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    badge: 0,
    badgeColor: "",
  },
  {
    label: "Customers",
    href: "/customers",
    icon: Users,
    badge: 0,
    badgeColor: "",
  },
  {
    label: "Expiring",
    href: "/expiring",
    icon: Clock,
    badge: 4,
    badgeColor: "bg-amber-500",
  },
  {
    label: "Expired",
    href: "/expired",
    icon: AlertTriangle,
    badge: 2,
    badgeColor: "bg-red-500",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    badge: 0,
    badgeColor: "",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#F8F9FC] text-slate-900">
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
    </div>
  );
}