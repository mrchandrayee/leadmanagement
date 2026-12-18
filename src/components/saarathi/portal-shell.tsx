"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const groups = [
  { label: "OVERVIEW", items: [["Dashboard","/dealership/dashboard","▦"]] },
  { label: "CUSTOMER JOURNEY", items: [["Customers","/dealership/customers","♙"],["Vehicle bookings","/dealership/bookings","▣"],["Documents","/dealership/documents","▤"]] },
  { label: "FINANCE & INSURANCE", items: [["Loan desk","/dealership/loans","₹"],["Bank agents","/dealership/agents/bank","♧"],["Insurance policies","/dealership/insurance","◇"],["Insurance agents","/dealership/agents/insurance","♧"]] },
  { label: "PAYMENT & DELIVERY", items: [["Down payments","/dealership/payments","▤"],["Vehicle deliveries","/dealership/deliveries","↗"]] },
  { label: "MANAGEMENT", items: [["Reports","/dealership/reports","▥"],["Audit log","/dealership/audit-logs","◷"],["Settings","/dealership/settings","⚙"]] },
] as const;

function PortalShellContent({ children, portal = "dealership" }: { children: React.ReactNode; portal?: "dealership" | "saas-admin" }) {
  const pathname = usePathname();
  const isAdmin = portal === "saas-admin";
  const adminGroups = [
    { label: "PLATFORM", items: [["Dashboard","/saas-admin/dashboard","▦"],["Companies","/saas-admin/companies","⌂"],["Plans","/saas-admin/plans","◇"],["Subscriptions","/saas-admin/subscriptions","₹"]] },
    { label: "CONFIGURATION", items: [["Pages","/saas-admin/pages","▤"],["WhatsApp gateway","/saas-admin/whatsapp-gateway","◉"],["Updates","/saas-admin/updates","↻"],["Settings","/saas-admin/settings","⚙"]] },
  ] as const;
  const navGroups = isAdmin ? adminGroups : groups;
  return <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
    <aside className="w-full border-b border-slate-200 bg-[#17243e] text-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-[258px] lg:flex-col lg:border-b-0 lg:border-r lg:border-slate-700">
      <div className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6">
        <span className="grid size-10 place-items-center rounded-xl bg-indigo-500 text-lg font-bold">S</span>
        <span><b className="block text-sm">Saarathi Motors</b><small className="text-[10px] uppercase tracking-[.14em] text-slate-400">{isAdmin ? "Super admin" : "Dealership workspace"}</small></span>
      </div>
      <nav className="grid max-h-[65vh] grid-cols-2 gap-3 overflow-y-auto px-3 py-5 sm:grid-cols-3 lg:block lg:max-h-none lg:flex-1">
        {navGroups.map(group => <div className="mb-5" key={group.label}>
          <p className="mb-2 px-3 text-[10px] font-bold tracking-[.16em] text-slate-500">{group.label}</p>
          {group.items.map(([label,href,icon]) => <Link key={href} href={href} className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${pathname === href ? "bg-indigo-500/20 font-semibold text-white ring-1 ring-indigo-400/30" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}><span className="w-5 text-center text-base">{icon}</span>{label}</Link>)}
        </div>)}
      </nav>
      <div className="hidden border-t border-white/10 p-4 lg:block"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-indigo-500/20 text-xs font-bold">AD</span><span><b className="block text-xs">Workspace Admin</b><small className="text-[10px] text-slate-400">Saarathi Motors</small></span></div></div>
    </aside>
    <div className="min-w-0 flex-1 lg:ml-[258px]">
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
        <div><p className="text-xs text-slate-500">{isAdmin ? "Platform administration" : "Dealership operations"}</p><p className="text-sm font-semibold">{isAdmin ? "Super Admin Portal" : "Saarathi Motors"}</p></div>
        <div className="flex items-center gap-4"><span className="hidden text-xs text-slate-500 sm:inline">18 Dec 2026</span><span className="grid size-9 place-items-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">{isAdmin ? "SA" : "SM"}</span></div>
      </header>
      <main className="mx-auto max-w-[1500px] p-5 sm:p-8">{children}</main>
    </div>
  </div>;
}


export function PortalShell(props: { children: React.ReactNode; portal?: "dealership" | "saas-admin" }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50" aria-busy="true" />}>
      <PortalShellContent {...props} />
    </Suspense>
  );
}
