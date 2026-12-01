// src/components/RenewModal.jsx
"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function RenewModal({ isOpen, onClose, customerName = "John Smith" }) {
  const [duration, setDuration] = useState("3");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600">
          <X size={18} />
        </button>

        <h3 className="text-lg font-bold text-slate-900">Renew subscription</h3>
        <p className="text-xs text-slate-500 mb-4">{customerName}</p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-2">Renew duration</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setDuration("3")}
                className={`p-2.5 rounded-xl border text-center transition ${duration === "3" ? "border-indigo-600 bg-indigo-50/50 text-indigo-600 font-bold" : "border-slate-200 text-slate-700"}`}
              >
                <p className="text-xs">3 months</p>
              </button>
              <button
                type="button"
                onClick={() => setDuration("6")}
                className={`p-2.5 rounded-xl border text-center transition ${duration === "6" ? "border-indigo-600 bg-indigo-50/50 text-indigo-600 font-bold" : "border-slate-200 text-slate-700"}`}
              >
                <p className="text-xs">6 months</p>
              </button>
              <button
                type="button"
                onClick={() => setDuration("12")}
                className={`p-2.5 rounded-xl border text-center transition ${duration === "12" ? "border-indigo-600 bg-indigo-50/50 text-indigo-600 font-bold" : "border-slate-200 text-slate-700"}`}
              >
                <p className="text-xs">12 months</p>
              </button>
            </div>
          </div>

          <div className="bg-indigo-50/70 p-3.5 rounded-xl border border-indigo-100 text-center space-y-0.5">
            <p className="text-[10px] text-indigo-500 uppercase font-bold tracking-wider">New expiration date</p>
            <p className="text-base font-extrabold text-indigo-700">Jan 5, 2027</p>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            Cancel
          </button>
          <button 
            onClick={() => {
              alert("Subscription Renewed!");
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            Confirm renew
          </button>
        </div>
      </div>
    </div>
  );
}