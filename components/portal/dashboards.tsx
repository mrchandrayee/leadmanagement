import Link from "next/link";
import { campaigns, companyRows, leadStages } from "@/lib/demo-data";
import { PageHeader } from "./page-header";

const companyBase = "/c/test/panel";

export function CompanyDashboard() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Welcome back. Here's what's happening with your team today."
        breadcrumb="Overview"
      />
      <div className="workspace-summary">
        <span><i className="summary-dot purple" /> Total Users: <b>3</b></span>
        <span><i className="summary-dot pink" /> Campaigns: <b>6</b></span>
        <span><i className="summary-dot green" /> Leads: <b>163</b></span>
      </div>
      <div className="dashboard-columns company-dashboard-top dashboard-gap-top">
        <section className="panel campaign-dashboard">
          <div className="panel-heading">
            <div>
              <h2>Active Campaigns</h2>
              <p>Campaigns currently running in your workspace</p>
            </div>
            <span className="quiet-badge">6 campaigns</span>
          </div>
          <div className="campaign-list">
            {campaigns.slice(0, 4).map((campaign) => (
              <Link
                className="campaign-row"
                href={`${companyBase}/campaigns/${campaign.id}`}
                key={campaign.id}
              >
                <span className="campaign-avatar">{campaign.name.slice(0, 1)}</span>
                <span>
                  <b>{campaign.name}</b>
                  <small>{campaign.type} · {campaign.total} leads</small>
                </span>
                <span className="status-pill success">{campaign.status}</span>
              </Link>
            ))}
          </div>
          <Link className="panel-footer-link" href={`${companyBase}/campaigns`}>
            View all campaigns <span>→</span>
          </Link>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Lead Status Summary</h2>
              <p>Current status of your lead pipeline</p>
            </div>
            <span className="live-pill"><i /> Live</span>
          </div>
          <div className="total-leads">
            <strong>163</strong>
            <span>Total leads</span>
          </div>
          <div className="status-breakdown">
            {leadStages.map((stage) => (
              <div className="status-line" key={stage.name}>
                <span><i className={`status-dot ${stage.color}`} />{stage.name}</span>
                <b>{stage.value}<small>{stage.percent}</small></b>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="dashboard-columns dashboard-gap-top">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Common tasks to help you get things done</p>
            </div>
          </div>
          <div className="quick-links">
            <Link href={`${companyBase}/leads/upload`}>
              <span className="quick-icon">⇧</span>
              <span><b>Upload leads</b><small>Import leads from a CSV file</small></span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href={`${companyBase}/campaigns/create`}>
              <span className="quick-icon">＋</span>
              <span><b>Create campaign</b><small>Set up a new calling campaign</small></span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href={`${companyBase}/task/create`}>
              <span className="quick-icon">☑</span>
              <span><b>Add a task</b><small>Keep follow-ups on track</small></span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Calls Analysis</h2>
              <p>Call activity at a glance</p>
            </div>
            <Link className="quiet-badge" href={`${companyBase}/reports/calls`}>View report</Link>
          </div>
          <div className="call-stats">
            <div><span>Total calls</span><b>0</b></div>
            <div><span>Connected</span><b>0</b></div>
            <div><span>Avg. duration</span><b>0m</b></div>
          </div>
          <div className="call-meter"><i /></div>
          <p className="field-note">No call activity recorded for this period.</p>
        </section>
      </div>
      <section className="panel dashboard-gap-top">
        <div className="panel-heading">
          <div><h2>Recent Leads</h2><p>Latest activity across your campaigns</p></div>
          <Link className="button button-quiet" href={`${companyBase}/reports/all-campaigns`}>View reports</Link>
        </div>
        <div className="campaign-list recent-leads-list">
          {[
            ["Olivia Rhye", "test", "Open"],
            ["Phoenix Baker", "test Clone", "In-Progress"],
            ["Lana Steiner", "MKA", "Open"],
          ].map(([name, campaign, status]) => (
            <div className="campaign-row" key={name}>
              <span className="campaign-avatar">{name.charAt(0)}</span>
              <span><b>{name}</b><small>{campaign}</small></span>
              <span className="status-pill neutral">{status}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function AdminDashboard() {
  return (
    <>
      <PageHeader
        title="Platform overview"
        description="Monitor companies, subscriptions, and platform activity."
        breadcrumb="Overview"
        action={<Link className="button button-primary" href="/saas/companies/create">＋ Add company</Link>}
      />
      <div className="stats-grid">
        {[
          ["Total companies", "4", "Active workspaces", "violet"],
          ["Active subscriptions", "4", "Across all companies", "green"],
          ["Renewals due", "1", "Needs your attention", "orange"],
          ["Available plans", "3", "Subscription plans", "blue"],
        ].map(([label, value, note, color]) => (
          <div className="stat-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{note}</small>
            <i className={`stat-icon ${color}`}>▦</i>
          </div>
        ))}
      </div>
      <div className="dashboard-columns dashboard-gap-top">
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Company registrations</h2><p>New workspaces added over time</p></div>
            <span className="quiet-badge">This year</span>
          </div>
          <div className="registration-chart" aria-label="Company registration chart">
            {[22, 38, 28, 54, 41, 66, 48, 77, 59, 86, 70, 96].map((height, index) => (
              <div className="registration-column" key={index}>
                <span style={{ height: `${height}%` }} />
                <small>{["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][index]}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Recent companies</h2><p>Latest platform workspaces</p></div>
            <Link className="text-button" href="/saas/companies">View all</Link>
          </div>
          <div className="company-list">
            {companyRows.slice(0, 3).map(([name, slug, domain, status], index) => (
              <Link className="company-row" href="/saas/companies" key={slug}>
                <span className="company-avatar">{name[0]}</span>
                <span><b>{name}</b><small>{domain}</small></span>
                <span className="status-pill success">{status}</span>
                <span className="sr-only">Company {index + 1}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <div className="dashboard-columns dashboard-gap-top">
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Upcoming renewals</h2><p>Subscriptions that need attention</p></div>
            <Link className="quiet-badge" href="/saas/subscriptions">Subscriptions</Link>
          </div>
          <div className="renewal-row">
            <span className="company-avatar">T</span>
            <span><b>TSS</b><small>Business plan</small></span>
            <strong>Due soon</strong>
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Platform shortcuts</h2><p>Manage your SaaS workspace</p></div>
          </div>
          <div className="quick-links">
            <Link href="/saas/plans"><span className="quick-icon">◇</span><span><b>Manage plans</b><small>Review platform subscriptions</small></span><span>→</span></Link>
            <Link href="/saas/settings"><span className="quick-icon">⚙</span><span><b>Platform settings</b><small>Update general configuration</small></span><span>→</span></Link>
          </div>
        </section>
      </div>
    </>
  );
}
