"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { EMPTY_ITEM_FORM, ITEM_STATUSES } from "../../constants/items";

const statusLabels = {
  active: "Active",
  draft: "Draft",
  archived: "Archived",
};

export default function ItemFormModal({
  open,
  mode,
  item,
  isSubmitting,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(EMPTY_ITEM_FORM);

  useEffect(() => {
    if (!open) {
      setForm(EMPTY_ITEM_FORM);
      return;
    }

    setForm(
      item
        ? {
            name: item.name,
            category: item.category,
            price: String(item.price),
            stock: String(item.stock),
            status: item.status,
          }
        : EMPTY_ITEM_FORM,
    );
  }, [item, open]);

  if (!open) {
    return null;
  }

  const handleChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur-sm">
      <div className="glass-panel relative w-full max-w-2xl rounded-[32px] p-6 shadow-[0_30px_120px_rgba(15,23,42,0.28)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="max-w-lg">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-700">{mode} item</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">
            {mode === "Create" ? "Add a new product" : "Update the selected product"}
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            Use the form below to update the locally persisted mock API and watch the list refresh instantly.
          </p>
        </div>

        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <label className="grid gap-2 sm:col-span-2">
            <span className="text-sm font-medium text-slate-700">Name</span>
            <input
              value={form.name}
              onChange={handleChange("name")}
              placeholder="Aurora Desk Lamp"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Category</span>
            <input
              value={form.category}
              onChange={handleChange("category")}
              placeholder="Workspace"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Status</span>
            <select
              value={form.status}
              onChange={handleChange("status")}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            >
              {ITEM_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Price</span>
            <input
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={handleChange("price")}
              placeholder="79"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Stock</span>
            <input
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleChange("stock")}
              placeholder="14"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            />
          </label>

          <div className="mt-2 flex flex-wrap justify-end gap-3 sm:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Saving..." : "Save item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}