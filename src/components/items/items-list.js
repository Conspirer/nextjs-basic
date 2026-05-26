"use client";

import { Edit3, Trash2, Clock3, Boxes } from "lucide-react";
import { formatDate } from "../../lib/utils";
import { formatStatus } from "../../constants/items";

function statusClasses(status) {
  if (status === "active") {
    return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200";
  }

  if (status === "draft") {
    return "bg-amber-100 text-amber-700 ring-1 ring-amber-200";
  }

  return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
}

function ItemCard({ item, onEdit, onDelete, isDeleting }) {
  return (
    <article className="glass-panel group rounded-[28px] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${statusClasses(item.status)}`}>
            {formatStatus(item.status)}
          </span>
          <h3 className="mt-4 text-2xl font-semibold text-slate-950">{item.name}</h3>
          <p className="mt-2 text-sm text-slate-500">{item.category}</p>
        </div>
        <p className="text-right text-3xl font-semibold text-slate-950">${Number(item.price).toFixed(0)}</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            <Boxes className="h-4 w-4" /> Stock
          </div>
          <p className="mt-2 text-lg font-semibold text-slate-900">{item.stock}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 px-4 py-3 sm:col-span-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            <Clock3 className="h-4 w-4" /> Updated
          </div>
          <p className="mt-2 text-sm font-medium text-slate-700">{formatDate(item.updatedAt)}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <Edit3 className="h-4 w-4" />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(item)}
          disabled={isDeleting}
          className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 className="h-4 w-4" />
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </article>
  );
}

export default function ItemsList({ items, onEdit, onDelete, deletingId }) {
  if (items.length === 0) {
    return (
      <div className="glass-panel rounded-[32px] px-6 py-14 text-center">
        <p className="text-lg font-semibold text-slate-950">No items found</p>
        <p className="mt-2 text-sm text-slate-500">Try a different search term or create a new item.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          isDeleting={deletingId === item.id}
        />
      ))}
    </div>
  );
}