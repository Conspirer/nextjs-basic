export default function LoadingState() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="glass-panel animate-pulse rounded-3xl p-5">
          <div className="h-4 w-28 rounded-full bg-slate-200" />
          <div className="mt-5 h-7 w-3/5 rounded-full bg-slate-200" />
          <div className="mt-3 h-4 w-4/5 rounded-full bg-slate-200" />
          <div className="mt-6 flex gap-3">
            <div className="h-10 w-24 rounded-2xl bg-slate-200" />
            <div className="h-10 w-24 rounded-2xl bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}