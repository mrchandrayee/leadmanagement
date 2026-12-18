"use client";

import { FormEvent, useState } from "react";

export function IntegrationSettings({ name }: { name: string }) {
  const [notice, setNotice] = useState("");

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("Settings saved in this demo session.");
  }

  return (
    <div className="integration-layout">
      <section className="panel integration-card">
        <div className="panel-heading">
          <div><h2>Connection settings</h2><p>Configure the connection for your workspace.</p></div>
          <span className="status-pill neutral">Not connected</span>
        </div>
        <form className="form-grid integration-fields" onSubmit={save}>
          <label>Integration name<input defaultValue={name} /></label>
          <label>Connection status<select defaultValue="Disconnected"><option>Disconnected</option><option>Connected</option></select></label>
          <label className="form-span">Webhook URL<input placeholder="https://example.com/webhook" /></label>
          <label className="form-span">Notes<textarea placeholder="Add connection notes" /></label>
          <div className="form-actions form-span"><button className="button button-primary" type="submit">Save settings</button></div>
        </form>
        {notice && <p className="inline-notice" role="status">{notice}</p>}
      </section>
      <aside className="panel integration-note">
        <h2>Connection guide</h2>
        <p>Enter your integration settings to connect this workspace. Keep access tokens secure and only use credentials from your own provider account.</p>
        <span className="status-pill neutral">Setup required</span>
      </aside>
    </div>
  );
}
