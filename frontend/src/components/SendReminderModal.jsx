// src/components/SendReminderModal.jsx
"use client";

import { useState } from "react";
import { X, Send, Copy, Check } from "lucide-react";

export default function SendReminderModal({ isOpen, onClose, customerName, customerPhone, expiryDays }) {
  const [selectedTemplate, setSelectedTemplate] = useState("3 days left");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // টেমপ্লেট অনুযায়ী মেসেজ টেক্সট ঠিক করা
  const getMessageText = () => {
    if (selectedTemplate === "7 days left") {
      return `Hi ${customerName}, your TV subscription expires on Oct 8, 2026 (7 days left). Please renew to keep your service running. Thank you!`;
    } else if (selectedTemplate === "3 days left") {
      return `Hi ${customerName}, your TV subscription expires on Oct 8, 2026 (3 days left). Please renew to keep your service running. Thank you!`;
    } else if (selectedTemplate === "1 day left") {
      return `Hi ${customerName}, your TV subscription expires tomorrow! Please renew immediately to avoid service interruption. Thank you!`;
    } else {
      return `Hi ${customerName}, your TV subscription has expired. Please renew now to restore your service. Thank you!`;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getMessageText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Send size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Send reminder</h2>
              <p className="text-xs text-slate-500">{customerName} · {customerPhone}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Quick Templates */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
              Quick template
            </label>
            <div className="flex flex-wrap gap-2">
              {["7 days left", "3 days left", "1 day left", "Expired"].map((template) => (
                <button
                  key={template}
                  onClick={() => setSelectedTemplate(template)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                    selectedTemplate === template
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {template}
                </button>
              ))}
            </div>
          </div>

          {/* Message Box */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Message
            </label>
            <textarea
              readOnly
              value={getMessageText()}
              rows={4}
              className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none resize-none shadow-inner"
            />
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied to clipboard!" : "Copy message"}
          </button>
        </div>

      </div>
    </div>
  );
}