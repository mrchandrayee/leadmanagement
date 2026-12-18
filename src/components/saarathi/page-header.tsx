import Link from "next/link";
export function PageHeader({ title, description, action }: { title: string; description: string; action?: { label: string; href: string } }) {
  return <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-indigo-600">Saarathi Motors · Dealership workspace</p><h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></div>
    {action ? <Link href={action.href} className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">{action.label}</Link> : null}
  </header>;
}
