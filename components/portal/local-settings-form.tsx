"use client";

import { FormEvent, useState } from "react";

type SettingsField = {
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "date" | "select" | "textarea";
  options?: string[];
  defaultValue?: string;
};

export function LocalSettingsForm({
  title,
  description,
  status,
  fields,
  toggleLabel,
}: {
  title: string;
  description: string;
  status?: string;
  fields: SettingsField[];
  toggleLabel?: string;
}) {
  const [notice, setNotice] = useState("");
  const [enabled, setEnabled] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Settings saved in this demo session.");
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <div><h2>{title}</h2><p>{description}</p></div>
        {status && <span className="status-pill neutral">{status}</span>}
      </div>
      <form className="form-grid integration-fields" onSubmit={submit}>
        {fields.map((field) => (
          <label className={field.type === "textarea" ? "form-span" : undefined} key={field.label}>
            {field.label}
            {field.type === "select" ? (
              <select defaultValue={field.defaultValue ?? field.options?.[0]}>
                {field.options?.map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : field.type === "textarea" ? (
              <textarea placeholder={field.placeholder} />
            ) : (
              <input type={field.type ?? "text"} placeholder={field.placeholder} defaultValue={field.defaultValue} />
            )}
          </label>
        ))}
        {toggleLabel && (
          <label className="remember-check form-span">
            <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />
            {toggleLabel}
          </label>
        )}
        <div className="form-actions form-span">
          <button className="button button-primary" type="submit">Save settings</button>
        </div>
      </form>
      {notice && <p className="inline-notice" role="status">{notice}</p>}
    </section>
  );
}

export function UpdateCheckButton() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="update-check-control">
      <button className="button button-primary" type="button" onClick={() => setChecked(true)}>
        {checked ? "Check again" : "Check for updates"}
      </button>
      {checked && <p className="inline-notice" role="status">No new updates are available.</p>}
    </div>
  );
}
