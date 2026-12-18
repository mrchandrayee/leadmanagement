"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { demoBookings, demoCustomers, demoDocuments, demoInsurance, demoLoans, demoPayments } from "@/src/lib/saarathi/demo-data";
import { evaluateDeliveryGate } from "@/src/lib/saarathi/workflow";
import { MetricCard } from "./metric-card";
import { PageHeader } from "./page-header";
import { StatusBadge } from "./status-badge";

type Row = Record<string, string | number>;
type Config = { title: string; description: string; add?: string; columns: string[]; rows: Row[] };

const currency = (v:number) => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(v);
const customerName = (id:string) => demoCustomers.find(c=>c.id===id)?.name ?? "Unknown customer";

const configs: Record<string, Config> = {
  customers: {title:"Customers",description:"Customer profiles connected to the existing Jini lead records.",add:"Add customer",columns:["Customer","Phone","City","Jini lead","Assigned to","Created"],rows:demoCustomers.map(c=>({Customer:c.name,Phone:c.phone,City:c.city??"—","Jini lead":c.leadId??"Not linked","Assigned to":c.assignedTo,Created:c.createdAt}))},
  bookings: {title:"Vehicle bookings",description:"Track customer bookings, vehicle interest and finance mode.",add:"Create booking",columns:["Booking","Customer","Vehicle model","Finance mode","Booking date","Status"],rows:demoBookings.map(b=>({Booking:b.bookingNumber,Customer:customerName(b.customerId),"Vehicle model":b.vehicleModel,"Finance mode":b.financeMode,"Booking date":b.bookingDate,Status:b.status}))},
  documents: {title:"Customer documents",description:"Review identity, address, booking and financial documents.",add:"Upload document",columns:["Customer","Document type","File","Status","Uploaded"],rows:demoDocuments.map(d=>({Customer:customerName(d.customerId),"Document type":d.type,File:d.fileName??"Not uploaded",Status:d.status,Uploaded:d.uploadedAt??"—"}))},
  loans: {title:"Loan desk",description:"Monitor bank finance cases, manually entered CIBIL scores and pending days.",add:"New loan case",columns:["Customer","Bank","Loan amount","CIBIL score","Status","Pending since"],rows:demoLoans.map(l=>({Customer:customerName(l.customerId),Bank:l.bank,"Loan amount":currency(l.amount),"CIBIL score":l.cibilScore??"—",Status:l.status,"Pending since":l.submittedAt}))},
  insurance: {title:"Insurance policies",description:"Track insurer, policy issuance and policy document uploads.",add:"Add policy",columns:["Customer","Insurer","Policy number","Status","Policy PDF"],rows:demoInsurance.map(i=>({Customer:customerName(i.customerId),Insurer:i.insurer,"Policy number":i.policyNumber??"Pending",Status:i.status,"Policy PDF":i.policyFileName??"Not uploaded"}))},
  payments: {title:"Down payments",description:"Record cash, UPI and bank transfer receipts against a booking.",add:"Record payment",columns:["Receipt","Customer","Amount","Date","Mode","Reference","Status"],rows:demoPayments.map(p=>({Receipt:p.receiptNumber,Customer:customerName(p.customerId),Amount:currency(p.amount),Date:p.date,Mode:p.mode,Reference:p.referenceNumber??"—",Status:p.status}))},
  "agents/bank": {title:"Bank agents",description:"Manage bank representatives and customer assignments.",add:"Add bank agent",columns:["Agent","Bank","Assigned cases","Status"],rows:[{Agent:"Ananya Rao",Bank:"Example National Bank","Assigned cases":1,Status:"Active"},{Agent:"Rohit Menon",Bank:"Example Cooperative Bank","Assigned cases":1,Status:"Active"}]},
  "agents/insurance": {title:"Insurance agents",description:"Manage insurer representatives and assigned customers.",add:"Add insurance agent",columns:["Agent","Insurer","Assigned customers","Status"],rows:[{Agent:"Meera Nair",Insurer:"Example General Insurance","Assigned customers":1,Status:"Active"},{Agent:"Arjun Das",Insurer:"Example Motor Cover","Assigned customers":1,Status:"Active"}]},
  reports: {title:"Dealership reports",description:"Operational summary of bookings, finance, insurance, payments and delivery.",columns:["Report","Description","Availability"],rows:[{Report:"Booking register",Description:"Bookings by date, model and status",Availability:"Prototype"},{Report:"Loan ageing",Description:"Bank-wise status and days pending",Availability:"Prototype"},{Report:"Insurance pending",Description:"Policies pending issuance",Availability:"Prototype"},{Report:"Payment register",Description:"Receipts by date and mode",Availability:"Prototype"},{Report:"Delivery readiness",Description:"Completed and blocked deliveries",Availability:"Prototype"}]},
  "audit-logs": {title:"Audit log",description:"Trace important dealership events and user activity.",columns:["Timestamp","Actor","Action","Record","Result"],rows:[{Timestamp:"18 Dec 2026 10:15",Actor:"Workspace Admin",Action:"Loan status updated",Record:"LOAN-8001",Result:"Success"},{Timestamp:"18 Dec 2026 09:42",Actor:"Document Verifier",Action:"Aadhaar verified",Record:"DOC-01",Result:"Success"},{Timestamp:"17 Dec 2026 16:20",Actor:"Cashier",Action:"Receipt recorded",Record:"SM-2026-000102",Result:"Success"}]},
  settings: {title:"Dealership settings",description:"Configure document types, finance rules, receipt settings and agents.",columns:["Setting","Current value","Configuration"],rows:[{Setting:"Required documents","Current value":"Aadhaar, PAN, Address proof, Photo, Booking form, Bank statement",Configuration:"Admin-managed"},{Setting:"Receipt prefix","Current value":"SM",Configuration:"Admin-managed"},{Setting:"Finance status rule","Current value":"Approved or Disbursed",Configuration:"Policy-managed"},{Setting:"Delivery validation","Current value":"Documents + Loan/Cash + Insurance + Down payment",Configuration:"Mandatory"}]},
};

const adminConfigs: Record<string,Config> = {
  dashboard:{title:"Super Admin Dashboard",description:"Platform overview across dealership tenants.",columns:["Metric","Current","Notes"],rows:[{Metric:"Companies",Current:"4",Notes:"Active tenant workspaces"},{Metric:"Plans",Current:"3",Notes:"Published subscription plans"},{Metric:"Subscriptions",Current:"4",Notes:"Across all tenants"},{Metric:"Platform updates",Current:"2",Notes:"Available releases"}]},
  companies:{title:"Companies",description:"Create and manage tenant workspaces.",add:"Create company",columns:["Company","Code","Domain","Status","Billing email"],rows:[{Company:"Saarathi Motors",Code:"saarathi",Domain:"saarathimotors.example",Status:"Active","Billing email":"accounts@saarathi.example"},{Company:"Demo Motors",Code:"demomotors",Domain:"demo.example",Status:"Active","Billing email":"demo@example.test"}]},
  plans:{title:"Plans",description:"Manage SaaS plans and included features.",add:"Create plan",columns:["Plan","Price","Billing cycle","Companies","Status"],rows:[{Plan:"Starter",Price:"₹1,999", "Billing cycle":"Monthly",Companies:2,Status:"Active"},{Plan:"Growth",Price:"₹4,999","Billing cycle":"Monthly",Companies:1,Status:"Active"},{Plan:"Enterprise",Price:"Custom","Billing cycle":"Annual",Companies:1,Status:"Active"}]},
  subscriptions:{title:"Subscriptions",description:"Review tenant plan assignment and renewal status.",columns:["Company","Plan","Start date","Renewal","Status"],rows:[{Company:"Saarathi Motors",Plan:"Growth","Start date":"18 Dec 2026",Renewal:"18 Jan 2027",Status:"Active"},{Company:"Demo Motors",Plan:"Starter","Start date":"10 Dec 2026",Renewal:"10 Jan 2027",Status:"Active"}]},
  pages:{title:"Pages",description:"Manage platform content pages.",add:"Create page",columns:["Page","Slug","Last updated","Status"],rows:[{Page:"Privacy Policy",Slug:"privacy-policy","Last updated":"18 Dec 2026",Status:"Published"},{Page:"Terms of Service",Slug:"terms","Last updated":"18 Dec 2026",Status:"Published"}]},
  "whatsapp-gateway":{title:"WhatsApp gateway",description:"Configure provider connection and callback settings.",columns:["Setting","Value","Status"],rows:[{Setting:"Provider",Value:"Not configured",Status:"Pending"},{Setting:"Webhook URL",Value:"Not configured",Status:"Pending"},{Setting:"Message dispatch",Value:"Disabled",Status:"Disabled"}]},
  updates:{title:"Updates",description:"Review platform release information.",columns:["Version","Release","Status"],rows:[{Version:"1.0.0",Release:"Initial dealership portal prototype",Status:"Draft"},{Version:"1.1.0",Release:"Jini CRM baseline (per SOW)",Status:"Reference"}]},
  settings:{title:"Platform settings",description:"Configure global tenancy and application defaults.",columns:["Setting","Value"],rows:[{Setting:"Application name",Value:"Saarathi Motors CRM"},{Setting:"Tenant isolation",Value:"Required"},{Setting:"Default timezone",Value:"Asia/Kolkata"},{Setting:"Document storage",Value:"Private object storage required"}]},
};

function Table({columns,rows}:{columns:string[];rows:Row[]}) {
  const [query,setQuery]=useState("");
  const filtered=useMemo(()=>rows.filter(row=>Object.values(row).some(value=>String(value).toLowerCase().includes(query.toLowerCase()))),[rows,query]);
  return <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
      <input aria-label="Search records" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search records..." className="w-full max-w-sm rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400"/>
      <span className="text-xs text-slate-500">{filtered.length} records</span>
    </div>
    <div className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm">
      <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500"><tr>{columns.map(c=><th key={c} className="whitespace-nowrap px-4 py-3 font-semibold">{c}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">{filtered.map((row,index)=><tr key={index} className="hover:bg-slate-50/70">{columns.map(c=><td key={c} className="whitespace-nowrap px-4 py-3 text-slate-700">{c==="Status" ? <StatusBadge status={String(row[c]??"—")}/> : row[c]??"—"}</td>)}</tr>)}</tbody>
    </table></div>
    {filtered.length===0?<p className="p-8 text-center text-sm text-slate-500">No matching records.</p>:null}
  </section>;
}

function Dashboard() {
  const pendingDocs=demoDocuments.filter(d=>d.status!=="verified").length;
  const pendingLoans=demoLoans.filter(l=>!["Approved","Disbursed","Rejected"].includes(l.status)).length;
  const pendingInsurance=demoInsurance.filter(i=>i.status!=="Issued").length;
  const gates=[
    {customer:"Aarav Sharma",gate:evaluateDeliveryGate({documentsComplete:false,loanComplete:false,cashBuyer:false,insuranceIssued:false,downPaymentComplete:true})},
    {customer:"Diya Nair",gate:evaluateDeliveryGate({documentsComplete:false,loanComplete:false,cashBuyer:true,insuranceIssued:true,downPaymentComplete:true})},
  ];
  return <>
    <PageHeader title="Dealership dashboard" description="Live operational view of the customer-to-delivery journey." action={{label:"New booking",href:"/dealership/bookings"}}/>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard label="Customers" value={String(demoCustomers.length)} hint="Customer profiles" icon="♙"/>
      <MetricCard label="Active bookings" value={String(demoBookings.length)} hint="Bookings in progress" icon="▣"/>
      <MetricCard label="Loan cases pending" value={String(pendingLoans)} hint="Need bank follow-up" icon="₹"/>
      <MetricCard label="Insurance pending" value={String(pendingInsurance)} hint="Policies to issue" icon="◇"/>
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex justify-between"><div><h2 className="font-semibold">Customer journey</h2><p className="mt-1 text-xs text-slate-500">Current pipeline across dealership modules</p></div><span className="text-xs text-slate-400">Updated just now</span></div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{[["Documents",pendingDocs],["Loans",pendingLoans],["Insurance",pendingInsurance],["Payments",demoPayments.length]].map(([name,value])=><div key={name} className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">{name}</p><p className="mt-2 text-2xl font-semibold">{value}</p></div>)}</div>
        <div className="mt-5 space-y-3">{demoBookings.map(b=><div key={b.id} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0"><div><p className="text-sm font-semibold">{customerName(b.customerId)}</p><p className="mt-1 text-xs text-slate-500">{b.bookingNumber} · {b.vehicleModel}</p></div><StatusBadge status={b.status}/></div>)}</div>
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="font-semibold">Delivery readiness</h2><p className="mt-1 text-xs text-slate-500">Deliveries are blocked until all requirements pass.</p><div className="mt-5 space-y-4">{gates.map(item=><div key={item.customer} className="rounded-lg border border-slate-100 p-3"><div className="flex justify-between gap-2"><b className="text-sm">{item.customer}</b><StatusBadge status={item.gate.ready?"Ready":"Blocked"}/></div><ul className="mt-2 space-y-1">{item.gate.blockers.map(b=><li key={b} className="text-xs text-rose-600">• {b}</li>)}</ul></div>)}</div></section>
    </div>
  </>;
}

function DeliveryPage() {
  const readiness=[
    {id:"BKG-3001",name:"Aarav Sharma",model:"Compact SUV ZX",gate:evaluateDeliveryGate({documentsComplete:false,loanComplete:false,cashBuyer:false,insuranceIssued:false,downPaymentComplete:true})},
    {id:"BKG-3002",name:"Diya Nair",model:"Sedan VX",gate:evaluateDeliveryGate({documentsComplete:false,loanComplete:false,cashBuyer:true,insuranceIssued:true,downPaymentComplete:true})},
    {id:"BKG-3003",name:"Kabir Rao",model:"Hatchback LX",gate:evaluateDeliveryGate({documentsComplete:false,loanComplete:false,cashBuyer:false,insuranceIssued:false,downPaymentComplete:false})},
  ];
  return <><PageHeader title="Vehicle deliveries" description="Review the pending prerequisites before vehicle handover."/>
    <div className="mb-4 grid gap-3 sm:grid-cols-3"><MetricCard label="Total pending" value="3" hint="Awaiting readiness" icon="◷"/><MetricCard label="Ready for delivery" value="0" hint="All gates passed" icon="✓"/><MetricCard label="Blocked" value="3" hint="Requirements outstanding" icon="!" /></div>
    <div className="space-y-3">{readiness.map(r=><section key={r.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">{r.name}</h2><p className="mt-1 text-xs text-slate-500">{r.id} · {r.model}</p></div><StatusBadge status={r.gate.ready?"Ready":"Blocked"}/></div><div className="mt-4 grid gap-2 sm:grid-cols-2">{r.gate.blockers.map(b=><p key={b} className="rounded-md bg-rose-50 px-3 py-2 text-xs text-rose-700">✕ {b}</p>)}{r.gate.ready?<p className="rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-700">All prerequisites met</p>:null}</div></section>)}</div>
  </>;
}

export function SaarathiPageContent({admin=false}:{admin?:boolean}) {
  const pathname=usePathname();
  const base=admin?"/saas-admin":"/dealership";
  const key=pathname.slice(base.length).split("/").filter(Boolean).join("/") || "dashboard";
  if(!admin && key==="dashboard") return <Dashboard/>;
  if(!admin && key==="deliveries") return <DeliveryPage/>;
  const config=(admin?adminConfigs:configs)[key] ?? (admin?adminConfigs.dashboard:configs.customers);
  return <><PageHeader title={config.title} description={config.description} action={config.add?{label:config.add,href:"#create"}:undefined}/><Table columns={config.columns} rows={config.rows}/><p className="mt-3 text-xs text-slate-400">Sample records are illustrative. Connect the Jini Laravel API and database before using real customer information.</p></>;
}
