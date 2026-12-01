// src/components/Toast.jsx
"use client";

import { useEffect } from "react";
import { Check, X } from "lucide-react";

export default function Toast({ toast, onClose, duration = 4000 }) {
  // নতুন toast এলে timer নতুন করে শুরু হবে
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [toast, onClose, duration]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-6 right-6 z-[60] flex w-[calc(100%-3rem)] max-w-sm items-start gap-3 rounded-xl border border-emerald-400 bg-white p-3.5 shadow-lg"
    >
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
        <Check size={14} strokeWidth={3} />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-slate-900">{toast.title}</p>
        {toast.message && (
          <p className="mt-0.5 text-[11px] text-slate-500">{toast.message}</p>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="shrink-0 text-slate-400 transition hover:text-slate-600"
      >
        <X size={14} />
      </button>
    </div>
  );
}