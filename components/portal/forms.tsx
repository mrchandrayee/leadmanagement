"use client";

import Link from "next/link";
import { FormEvent, ReactNode, useState } from "react";
import { PageHeader } from "./page-header";

type Field = {
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "number" | "date" | "select" | "textarea";
  options?: string[];
  required?: boolean;
};

type SimpleFormPageProps = {
  title: string;
  description: string;
  backHref: string;
  fields: Field[];
  submitLabel?: string;
};

export function SimpleFormPage({
  title,
  description,
  backHref,
  fields,
  submitLabel = "Save changes",
}: SimpleFormPageProps) {
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Saved in this demo session.");
  }

  return (
    <section className="panel form-page">
      <div className="form-page-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="button button-quiet" href={backHref}>← Back</Link>
      </div>
      <form className="form-grid" onSubmit={submit}>
        {fields.map((field) => (
          <label className={field.type === "textarea" ? "form-span" : undefined} key={field.label}>
            {field.label}
            {field.type === "textarea" ? (
              <textarea placeholder={field.placeholder} required={field.required} />
            ) : field.type === "select" ? (
              <select defaultValue="" required={field.required}>
                <option value="" disabled>Select {field.label.toLowerCase()}</option>
                {(field.options ?? []).map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : (
              <input
                type={field.type ?? "text"}
                placeholder={field.placeholder}
                required={field.required}
              />
            )}
          </label>
        ))}
        <div className="form-actions form-span">
          <Link className="button button-quiet" href={backHref}>Cancel</Link>
          <button className="button button-primary" type="submit">{submitLabel}</button>
        </div>
      </form>
      {notice && <div className="inline-notice" role="status"><span>✓</span>{notice}</div>}
    </section>
  );
}

export function CampaignFormPage() {
  const [active, setActive] = useState(true);
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const agents = ["Super Admin", "Technicain", "test"];

  function toggleAgent(agent: string) {
    setSelectedAgents((current) =>
      current.includes(agent)
        ? current.filter((selected) => selected !== agent)
        : [...current, agent],
    );
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Campaign saved in this demo session.");
  }

  return (
    <div className="campaign-form-layout">
      <form className="campaign-form" onSubmit={submit}>
        <section className="panel">
          <div className="form-section-heading">
            <span className="form-section-icon">C</span>
            <div><h2>Campaign details</h2><p>Basic information</p><small>These details appear across the app and reports.</small></div>
          </div>
          <div className="form-grid">
            <label>Campaign Name *<input placeholder="e.g. Real Estate Leads - Feb" required /></label>
            <label>Campaign Type *<input placeholder="e.g. Real Estate / Insurance / Education" required /></label>
            <label>Priority
              <select defaultValue=""><option value="">— Select priority —</option><option>High</option><option>Medium</option><option>Low</option></select>
              <small>Used in campaign list priority badge.</small>
            </label>
            <label>Campaign Team Leader
              <select defaultValue=""><option value="">— Select manager —</option><option>Super Admin</option><option>Technicain</option><option>test</option></select>
            </label>
          </div>
        </section>
        <section className="panel">
          <div className="form-section-heading compact">
            <div><h2>Rules</h2><p>Distribution &amp; duplicates</p><small>Control how leads are distributed and how duplicate leads are handled.</small></div>
          </div>
          <div className="form-grid">
            <label>Lead Distribution
              <select defaultValue="Equal per agent"><option>Default</option><option>Half chunk</option><option>Equal per agent</option><option>Round robin</option><option>10 leads chunk</option></select>
            </label>
            <label>Duplicate Check
              <select defaultValue="Allow duplicates"><option>Allow duplicates</option><option>Skip duplicates (same phone/email)</option></select>
            </label>
            <fieldset className="form-span status-choice">
              <legend>Status</legend>
              <button className={active ? "selected" : ""} type="button" onClick={() => setActive(true)}>Active</button>
              <button className={!active ? "selected" : ""} type="button" onClick={() => setActive(false)}>Inactive</button>
              <small>Selected: {active ? "Active" : "Inactive"}</small>
            </fieldset>
          </div>
        </section>
        <section className="panel">
          <div className="form-section-heading">
            <span className="form-section-icon">A</span>
            <div><h2>Assignments</h2><p>Assign users</p><small>Choose the users who will work on this campaign.</small></div>
            <b className="assignment-count">{selectedAgents.length} selected</b>
          </div>
          <div className="assignment-list">
            {agents.map((agent) => (
              <label key={agent}>
                <input type="checkbox" checked={selectedAgents.includes(agent)} onChange={() => toggleAgent(agent)} />
                <span>{agent}</span>
              </label>
            ))}
          </div>
          <div className="form-actions">
            <Link className="button button-quiet" href="/c/test/panel/campaigns">Cancel</Link>
            <button className="button button-primary" type="submit">Create Campaign</button>
          </div>
        </section>
      </form>
      <aside className="panel best-practice">
        <h2>Best practice</h2>
        <p>Use a naming format like: Product • Source • Month</p>
        <p><b>Example:</b> Insurance • Facebook • Feb</p>
      </aside>
      {notice && <div className="toast" role="status"><span>✓</span>{notice}<button type="button" onClick={() => setNotice("")}>×</button></div>}
    </div>
  );
}

export function UploadLeadsPage() {
  const [fileName, setFileName] = useState("");
  const [notice, setNotice] = useState("");
  return (
    <>
      <PageHeader title="Upload Leads" description="Import a spreadsheet and assign leads to a campaign." />
      <div className="integration-layout">
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Upload leads</h2><p>Choose your campaign and upload a CSV file.</p></div>
          </div>
          <form className="upload-form" onSubmit={(event) => { event.preventDefault(); setNotice(fileName ? `${fileName} is ready to import.` : "Choose a CSV file first."); }}>
            <label className="form-grid">
              <span>Campaign</span>
              <select defaultValue=""><option value="">Select a campaign</option><option>MKA</option><option>test</option><option>test Clone</option></select>
            </label>
            <label className="upload-drop">
              <span className="upload-icon">⇧</span>
              <b>{fileName || "Choose a CSV file to upload"}</b>
              <small>CSV files only. Use the sample template to match the required columns.</small>
              <input type="file" accept=".csv,text/csv" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} />
            </label>
            <div className="upload-actions">
              <a className="button button-quiet" href="/demo-leads.csv" download>Download sample CSV</a>
              <button className="button button-primary" type="submit">Upload leads</button>
            </div>
            {notice && <p className="inline-notice" role="status">{notice}</p>}
          </form>
        </section>
        <aside className="panel integration-note">
          <h2>Before you upload</h2>
          <p>Keep a name and phone number column in your CSV. Duplicate leads can be checked using your campaign settings.</p>
          <span className="status-pill neutral">Supported format · CSV</span>
        </aside>
      </div>
    </>
  );
}

export function PanelSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return <section className="panel"><div className="panel-heading"><div><h2>{title}</h2><p>{description}</p></div></div>{children}</section>;
}
