export function MetricCard({ label, value, hint, icon }: { label: string; value: string; hint: string; icon: string }) {
  return <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="flex items-start justify-between"><p className="text-sm text-slate-500">{label}</p><span className="grid size-9 place-items-center rounded-lg bg-indigo-50 text-lg text-indigo-600">{icon}</span></div>
    <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
    <p className="mt-1 text-xs text-slate-500">{hint}</p>
  </section>;
}
