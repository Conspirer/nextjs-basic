import { Database, Layers3, PackageCheck, Archive } from "lucide-react";
import { formatStatus } from "../../constants/items";

function StatCard({ label, value, icon: Icon, tone }) {
  return (
    <div className="glass-panel rounded-3xl p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-slate-950">{value}</p>
        </div>
        <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}>
          <Icon className="h-5 w-5 text-white" />
        </span>
      </div>
    </div>
  );
}

export default function SummaryCards({ items = [] }) {
  const total = items.length;
  const active = items.filter((item) => item.status === "active").length;
  const draft = items.filter((item) => item.status === "draft").length;
  const archived = items.filter((item) => item.status === "archived").length;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Total items" value={total} icon={Database} tone="bg-slate-900" />
      <StatCard label={formatStatus("active")} value={active} icon={PackageCheck} tone="bg-emerald-600" />
      <StatCard label={formatStatus("draft")} value={draft} icon={Layers3} tone="bg-amber-500" />
      <StatCard label={formatStatus("archived")} value={archived} icon={Archive} tone="bg-cyan-600" />
    </div>
  );
}