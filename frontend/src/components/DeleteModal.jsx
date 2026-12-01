// src/components/DeleteModal.jsx
"use client";

import { X, Trash2 } from "lucide-react";

export default function DeleteModal({ isOpen, onClose, customerName, onDelete }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      {/* Modal Box */}
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition"
        >
          <X size={18} />
        </button>

        {/* Warning Icon */}
        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
          <Trash2 size={22} />
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          Delete {customerName}?
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed mb-6">
          This permanently removes the customer and their subscription records. This cannot be undone.
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              if (onDelete) onDelete();
              onClose();
            }}
            className="flex-1 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-md shadow-red-200 transition"
          >
            Delete customer
          </button>
        </div>

      </div>
    </div>
  );
}