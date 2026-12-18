"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { campaigns } from "@/lib/demo-data";
import { DataTable, TableColumn } from "./data-table";
import { PageHeader } from "./page-header";

type PipelineLead = {
  name: string;
  campaign: string;
  campaignId: number;
  updated: string;
  status: string;
  assignee: string;
};

const sampleLeads: PipelineLead[] = [
  { name: "Olivia Rhye", campaign: "MKA", campaignId: 23, updated: "Today, 10:42 AM", status: "Open", assignee: "Technicain" },
  { name: "Phoenix Baker", campaign: "test", campaignId: 22, updated: "Today, 10:18 AM", status: "In-Progress", assignee: "Super Admin" },
  { name: "Lana Steiner", campaign: "test Clone", campaignId: 16, updated: "Today, 9:54 AM", status: "Open", assignee: "test" },
  { name: "Demi Wilkinson", campaign: "MKA", campaignId: 23, updated: "Yesterday", status: "Converted", assignee: "Technicain" },
  { name: "Candice Wu", campaign: "test", campaignId: 22, updated: "Yesterday", status: "Lost", assignee: "test" },
];

const columns: TableColumn<PipelineLead>[] = [
  { key: "name", label: "Lead" },
  { key: "campaign", label: "Campaign" },
  { key: "status", label: "Stage" },
  { key: "assignee", label: "Assigned to" },
  { key: "updated", label: "Last activity" },
];

const stages = ["Open", "In-Progress", "Converted", "Lost"];

export function PipelineBoard() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [campaignFilter, setCampaignFilter] = useState("All campaigns");
  const [stageFilter, setStageFilter] = useState("All stages");
  const [view, setView] = useState<"board" | "list">("board");
  const visibleLeads = useMemo(
    () =>
      sampleLeads.filter(
        (lead) =>
          (campaignFilter === "All campaigns" || lead.campaign === campaignFilter) &&
          (stageFilter === "All stages" || lead.status === stageFilter),
      ),
    [campaignFilter, stageFilter],
  );

  return (
    <>
      <PageHeader title="Pipeline" description="Track leads as they move through your sales process." />
      <div className="pipeline-toolbar">
        <div className="board-controls">
          <button
            className="button button-quiet"
            type="button"
            onClick={() => setFiltersOpen((open) => !open)}
            aria-expanded={filtersOpen}
          >
            ☷ Filters
          </button>
          <button
            className="button button-quiet"
            type="button"
            onClick={() => setView((current) => current === "board" ? "list" : "board")}
          >
            {view === "board" ? "Board view" : "List view"} ↔
          </button>
          {(campaignFilter !== "All campaigns" || stageFilter !== "All stages") && (
            <button
              className="text-button"
              type="button"
              onClick={() => {
                setCampaignFilter("All campaigns");
                setStageFilter("All stages");
              }}
            >
              Clear filters
            </button>
          )}
        </div>
        {filtersOpen && (
          <div className="pipeline-filter-panel">
            <label>
              Campaign
              <select value={campaignFilter} onChange={(event) => setCampaignFilter(event.target.value)}>
                <option>All campaigns</option>
                {campaigns.map((campaign) => <option key={campaign.id}>{campaign.name}</option>)}
              </select>
            </label>
            <label>
              Stage
              <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value)}>
                <option>All stages</option>
                {stages.map((stage) => <option key={stage}>{stage}</option>)}
              </select>
            </label>
            <span>{visibleLeads.length} sample leads</span>
          </div>
        )}
        {view === "board" ? (
          <div className="pipeline-board">
            {stages.map((stage) => {
              const stageLeads = visibleLeads.filter((lead) => lead.status === stage);
              const color = stage === "Open" ? "violet" : stage === "Converted" ? "green" : stage === "Lost" ? "orange" : "blue";
              return (
                <section className="pipeline-column" key={stage}>
                  <header>
                    <span><i className={`status-dot ${color}`} />{stage}</span>
                    <b>{stageLeads.length}</b>
                  </header>
                  {stageLeads.map((lead) => (
                    <article className="pipeline-card" key={lead.name}>
                      <Link href={`/c/test/panel/campaigns/${lead.campaignId}/leads`}><b>{lead.name}</b></Link>
                      <span>{lead.campaign} · {lead.assignee}</span>
                      <small>Updated {lead.updated}</small>
                      <Link className="pipeline-card-action" href={`/c/test/panel/campaigns/${lead.campaignId}/leads`}>Open lead →</Link>
                    </article>
                  ))}
                  {stageLeads.length === 0 && <p className="empty-state">No leads in this stage.</p>}
                </section>
              );
            })}
          </div>
        ) : (
          <DataTable
            columns={columns}
            rows={visibleLeads}
            searchPlaceholder="Search leads..."
            rowHref={{ prefix: "/c/test/panel/campaigns/", key: "campaignId", suffix: "/leads" }}
          />
        )}
      </div>
    </>
  );
}
