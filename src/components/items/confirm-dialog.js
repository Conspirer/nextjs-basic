"use client";

import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ open, item, isSubmitting, onClose, onConfirm }) {
  if (!open || !item) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 px-4 py-6 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-lg rounded-[32px] p-6 shadow-[0_30px_120px_rgba(15,23,42,0.28)]">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
          <AlertTriangle className="h-6 w-6" />
        </div>

        <h2 className="mt-5 text-3xl font-semibold text-slate-950">Delete this item?</h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          <span className="font-semibold text-slate-800">{item.name}</span> will be removed from the collection. This action can be undone by recreating the item.
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirm}
            className="rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Deleting..." : "Delete item"}
          </button>
        </div>
      </div>
    </div>
  );
}