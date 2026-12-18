"use client";

import { useState } from "react";
import { campaigns, employees } from "@/lib/demo-data";
import { titleFromSlug } from "@/lib/portal-data";
import { DataTable, TableColumn } from "./data-table";

type ReportRow = Record<string, string | number>;
type ReportColumn = TableColumn<ReportRow>;

export function ReportsView({ slug }: { slug: string[] }) {
  const title = titleFromSlug(slug);
  const isCallReport = slug[1] === "calls";
  const [selectedRange, setSelectedRange] = useState("This month");
  const [selectedCampaign, setSelectedCampaign] = useState("All campaigns");
  const [selectedAgent, setSelectedAgent] = useState("All agents");
  const [appliedRange, setAppliedRange] = useState("This month");
  const [appliedCampaign, setAppliedCampaign] = useState("All campaigns");
  const [appliedAgent, setAppliedAgent] = useState("All agents");
  const baseRows: ReportRow[] = isCallReport
    ? [
        { agent: "Technicain", campaign: "test", calls: 0, connected: 0, duration: "—", date: "Today" },
        { agent: "Super Admin", campaign: "MKA", calls: 0, connected: 0, duration: "—", date: "Today" },
        { agent: "test", campaign: "test Clone", calls: 0, connected: 0, duration: "—", date: "Yesterday" },
      ]
    : campaigns.map((campaign) => ({
        campaign: campaign.name,
        type: campaign.type,
        leads: campaign.total,
        open: campaign.open,
        converted: campaign.total - campaign.open - campaign.closed,
        calls: 0,
        status: campaign.status,
      }));
  const columns: ReportColumn[] = isCallReport
    ? [
        { key: "agent", label: "Agent" },
        { key: "campaign", label: "Campaign" },
        { key: "calls", label: "Total calls" },
        { key: "connected", label: "Connected" },
        { key: "duration", label: "Duration" },
        { key: "date", label: "Date" },
      ]
    : [
        { key: "campaign", label: "Campaign" },
        { key: "type", label: "Campaign type" },
        { key: "leads", label: "Total leads" },
        { key: "open", label: "Open" },
        { key: "converted", label: "Converted" },
        { key: "calls", label: "Calls" },
        { key: "status", label: "Status" },
      ];
  const rows = baseRows.filter(
    (row) =>
      (appliedCampaign === "All campaigns" || row.campaign === appliedCampaign) &&
      (!isCallReport || appliedAgent === "All agents" || row.agent === appliedAgent),
  );
  const totals = rows.reduce<{ leads: number; calls: number; connected: number }>(
    (summary, row) => ({
      leads: summary.leads + Number(row.leads ?? 0),
      calls: summary.calls + Number(row.calls ?? 0),
      connected: summary.connected + Number(row.connected ?? 0),
    }),
    { leads: 0, calls: 0, connected: 0 },
  );

  function applyFilters() {
    setAppliedRange(selectedRange);
    setAppliedCampaign(selectedCampaign);
    setAppliedAgent(selectedAgent);
  }

  const metricCards = isCallReport
    ? [
        ["Total calls", String(totals.calls)],
        ["Connected calls", String(totals.connected)],
        ["Average duration", "—"],
        ["Connection rate", totals.calls ? `${Math.round((totals.connected / totals.calls) * 100)}%` : "0%"],
      ]
    : [
        ["Total campaigns", String(rows.length)],
        ["Total leads", String(totals.leads)],
        ["Open leads", String(rows.reduce<number>((sum, row) => sum + Number(row.open ?? 0), 0))],
        ["Conversion rate", totals.leads ? `${((rows.reduce<number>((sum, row) => sum + Number(row.converted ?? 0), 0) / totals.leads) * 100).toFixed(1)}%` : "0%"],
      ];

  return (
    <>
      <div className="page-heading">
        <div><h1>{title}</h1><p>Review activity and performance across your campaigns.</p></div>
      </div>
      <section className="panel report-filter-panel">
        <div className="report-filters">
          <label>
            Date range
            <select value={selectedRange} onChange={(event) => setSelectedRange(event.target.value)}>
              <option>This month</option><option>Last 30 days</option><option>This year</option>
            </select>
          </label>
          <label>
            Campaign
            <select value={selectedCampaign} onChange={(event) => setSelectedCampaign(event.target.value)}>
              <option>All campaigns</option>
              {campaigns.map((campaign) => <option key={campaign.id}>{campaign.name}</option>)}
            </select>
          </label>
          {isCallReport && (
            <label>
              Agent
              <select value={selectedAgent} onChange={(event) => setSelectedAgent(event.target.value)}>
                <option>All agents</option>
                {employees.map((employee) => <option key={employee.name}>{employee.name}</option>)}
              </select>
            </label>
          )}
          <button className="button button-primary" type="button" onClick={applyFilters}>Apply filters</button>
        </div>
      </section>
      <div className="stats-grid report-stats">
        {metricCards.map(([label, value]) => (
          <div className="stat-card" key={label}><span>{label}</span><strong>{value}</strong><small>{appliedRange}</small></div>
        ))}
      </div>
      <div className="dashboard-columns dashboard-gap-top">
        <section className="panel report-panel">
          <div className="panel-heading"><div><h2>{isCallReport ? "Call activity" : "Campaign performance"}</h2><p>Activity during {appliedRange.toLowerCase()}</p></div><span className="quiet-badge">{appliedRange}</span></div>
          <div className="report-bars">{[29, 46, 34, 58, 42, 70, 38, 63, 49, 78, 60, 84].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div>
          <div className="chart-labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><h2>Performance summary</h2><p>Key metrics for your selection</p></div></div>
          <div className="settings-aside">
            <div className="overview-line"><span>Lead follow-up</span><b>On track</b></div>
            <div className="overview-line"><span>Calls recorded</span><b>{totals.calls}</b></div>
            <div className="overview-line"><span>Campaigns shown</span><b>{rows.length}</b></div>
            <div className="overview-line"><span>Applied range</span><b>{appliedRange}</b></div>
          </div>
        </section>
      </div>
      <div className="dashboard-gap-top">
        <DataTable columns={columns} rows={rows} searchPlaceholder={`Search ${title.toLowerCase()}...`} />
      </div>
    </>
  );
}
