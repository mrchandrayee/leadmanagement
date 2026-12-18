"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type LoginRole = "company" | "admin";
type LegalSection = "terms" | "privacy";

export function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<LoginRole>("company");
  const [email, setEmail] = useState("demo@company.com");
  const [password, setPassword] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [legalSection, setLegalSection] = useState<LegalSection | null>(null);

  function chooseRole(nextRole: LoginRole) {
    setRole(nextRole);
    setEmail(nextRole === "admin" ? "demo@admin.com" : "demo@company.com");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (resetMode) {
      setResetSent(true);
      return;
    }
    router.push(role === "admin" ? "/c/test/panel/dashboard" : "/dealership/dashboard");
  }

  return (
    <main className="login-page">
      <section className="login-story">
        <a className="brand login-brand" href="/login" aria-label="Telemarketing Panel">
          <span className="brand-mark">L</span>
          <span>
            Laravel <b>/ Telemarketing Panel</b>
          </span>
        </a>
        <div className="story-content">
          <span className="eyebrow">SMARTER CONVERSATIONS. BETTER RESULTS.</span>
          <h1>Power your team with intelligent calling.</h1>
          <p>
            Manage campaigns, organize leads, and help your team make every
            conversation count.
          </p>
          <div className="story-points">
            <div>
              <span className="story-point-icon">✓</span>
              <span>
                <b>One place for your team</b>
                <small>Campaigns, leads, and follow-ups in sync</small>
              </span>
            </div>
            <div>
              <span className="story-point-icon">↗</span>
              <span>
                <b>Clear performance insights</b>
                <small>See progress across your calling operation</small>
              </span>
            </div>
          </div>
        </div>
        <div className="story-footer">
          <span>© 2026 Telemarketing Panel</span>
          <small>Built for teams that move forward.</small>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <a className="brand mobile-brand" href="/login" aria-label="Telemarketing Panel">
            <span className="brand-mark">L</span>
            <span>
              Laravel <b>/ Telemarketing Panel</b>
            </span>
          </a>
          <div className="login-title">
            <span className="online-indicator">
              <i /> Secure sign in
            </span>
            <h2>{resetMode ? "Reset your password" : "Welcome back"}</h2>
            <p>{resetMode ? "Enter your email to continue." : "Sign in to your Telemarketing Panel account"}</p>
          </div>
          <div className="portal-selector" aria-label="Choose a portal">
            <button
              className={`portal-option ${role === "company" ? "selected" : ""}`}
              type="button"
              onClick={() => chooseRole("company")}
              aria-pressed={role === "company"}
            >
              <span className="portal-icon">▦</span>
              <span>
                <b>Company portal</b>
                <small>Manage your team</small>
              </span>
            </button>
            <button
              className={`portal-option ${role === "admin" ? "selected" : ""}`}
              type="button"
              onClick={() => chooseRole("admin")}
              aria-pressed={role === "admin"}
            >
              <span className="portal-icon">♙</span>
              <span>
                <b>Super admin</b>
                <small>Manage the platform</small>
              </span>
            </button>
          </div>
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              autoComplete="username"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            {!resetMode && (
              <>
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  autoComplete="current-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                />
                <label className="remember-check">
                  <input type="checkbox" />
                  Remember me
                  <button className="login-inline-link" type="button" onClick={() => { setResetMode(true); setResetSent(false); }}>
                    Forgot password?
                  </button>
                </label>
              </>
            )}
            <button className="button button-primary login-submit" type="submit">
              {resetMode ? "Send reset instructions" : "Sign in"} <span aria-hidden="true">→</span>
            </button>
            {resetMode && (
              <button className="login-inline-link reset-back" type="button" onClick={() => setResetMode(false)}>
                Back to sign in
              </button>
            )}
            {resetSent && (
              <p className="inline-notice reset-notice" role="status">
                Password reset email isn’t configured in this local demo.
              </p>
            )}
          </form>
          <div className="demo-credentials">
            <span className="credential-dot" />
            <span>
              <b>Live demo environment</b>
              <small>Explore the {role === "admin" ? "super admin" : "company"} portal</small>
            </span>
            <span className="credential-lock" aria-hidden="true">⌑</span>
          </div>
          <p className="login-legal">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
          <div className="legal-links">
            <button type="button" onClick={() => setLegalSection("terms")}>Terms</button>
            <button type="button" onClick={() => setLegalSection("privacy")}>Privacy</button>
            <a href="mailto:support@example.com">Contact support</a>
          </div>
        </div>
      </section>
      {legalSection && (
        <div className="legal-modal-backdrop">
          <section
            className="legal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <button className="legal-modal-close" type="button" onClick={() => setLegalSection(null)} aria-label="Close">
              ×
            </button>
            <h2 id="legal-modal-title">{legalSection === "terms" ? "Terms of use" : "Privacy information"}</h2>
            <p>
              This is a local demonstration app. Sign-in, forms, and sample records are not connected to a production service.
              Do not enter real credentials or sensitive information.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
