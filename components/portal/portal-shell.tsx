"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useState } from "react";
import {
  adminNavigation,
  companyNavigation,
  isNavigationItemActive,
  PortalRole,
} from "@/lib/portal-data";

type PortalShellProps = {
  role: PortalRole;
  children: ReactNode;
};

export function PortalShell({ role, children }: PortalShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [sidebarProfileOpen, setSidebarProfileOpen] = useState(false);
  const [topProfileOpen, setTopProfileOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const navigation = role === "admin" ? adminNavigation : companyNavigation;
  const isAdmin = role === "admin";
  const isCrmSuperAdmin = pathname.startsWith("/c/");
  const isPlatformAdmin = isAdmin || isCrmSuperAdmin;
  const accountEmail = isPlatformAdmin ? "demo@admin.com" : "demo@company.com";
  const accountTitle = isPlatformAdmin ? "Super Admin" : "Company Admin";

  function signOut() {
    router.push("/login");
  }

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}
      <div className={`sidebar-wrap ${sidebarOpen ? "mobile-open" : ""}`}>
        <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`} aria-label="Sidebar">
          <div className="sidebar-heading">
            <Link
              className="brand"
              href={isAdmin ? "/saas/dashboard" : "/c/test/panel/dashboard"}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="brand-mark">{isAdmin ? "J" : "A"}</span>
              <span>{isAdmin ? "Jini CRM" : "Admin Panel"}</span>
            </Link>
            <span className="product-tag">{isPlatformAdmin ? "ADMIN" : "COMPANY"}</span>
          </div>
          {!isPlatformAdmin && (
            <div className="workspace-menu-wrap">
              <button
                className="workspace-picker"
                type="button"
                onClick={() => setWorkspaceOpen((open) => !open)}
                aria-expanded={workspaceOpen}
              >
                <span className="workspace-monogram">T</span>
                <span>
                  <b>Test Company</b>
                  <small>Company workspace</small>
                </span>
                <span className="workspace-chevron">⌄</span>
              </button>
              {workspaceOpen && (
                <div className="workspace-menu">
                  <span>Current workspace</span>
                  <Link href="/c/test/panel/dashboard" onClick={() => setWorkspaceOpen(false)}>
                    <b>Test Company</b><small>Active workspace</small>
                  </Link>
                  <Link href="/login" onClick={() => setWorkspaceOpen(false)}>
                    Switch account
                  </Link>
                </div>
              )}
            </div>
          )}
          <nav className="sidebar-nav">
            {navigation.map((group) => (
              <section className="nav-group" key={group.label}>
                <div className="nav-group-label">{group.label}</div>
                {group.items.map((item) => {
                  const active = isNavigationItemActive(pathname, item.href);
                  return (
                    <Link
                      className={`nav-link ${active ? "active" : ""}`}
                      href={item.href}
                      key={item.href}
                      onClick={() => setSidebarOpen(false)}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="crm-icon" aria-hidden="true">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </section>
            ))}
          </nav>
          <div className="sidebar-bottom">
            {!isPlatformAdmin && (
              <div className="plan-status">
                <div><span>Plan usage</span><b>68%</b></div>
                <div className="progress"><i /></div>
                <small>2 of 3 team members active</small>
              </div>
            )}
            {sidebarProfileOpen && (
              <div className="sidebar-profile-menu">
                <Link
                  href={isAdmin ? "/saas/settings" : "/c/test/panel/settings/profile"}
                  onClick={() => setSidebarProfileOpen(false)}
                >
                  Account settings
                </Link>
                <button type="button" onClick={signOut}>Sign out</button>
              </div>
            )}
            <button
              className="profile-button"
              type="button"
              onClick={() => setSidebarProfileOpen((open) => !open)}
              aria-expanded={sidebarProfileOpen}
            >
              <span className="user-avatar">S</span>
              <span>
                <b>{accountTitle}</b>
                <small>{accountEmail}</small>
              </span>
              <span className="logout-mark" aria-hidden="true">⋯</span>
            </button>
          </div>
        </aside>
      </div>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Toggle sidebar"
            >
              ☰
            </button>
            <label className="topbar-search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder={isAdmin ? "Search companies, plans…" : "Search leads, campaigns…"}
                aria-label={isAdmin ? "Search companies and plans" : "Search leads and campaigns"}
              />
              <kbd>⌘ K</kbd>
            </label>
          </div>
          <div className="topbar-actions">
            {notificationsOpen && (
              <div className="notification-popover">
                <b>Notifications</b>
                <p>You’re all caught up. New activity will appear here.</p>
                <button
                  className="text-button"
                  type="button"
                  onClick={() => setNotificationsOpen(false)}
                >
                  Close
                </button>
              </div>
            )}
            <button
              className="icon-button notification-button"
              type="button"
              onClick={() => setNotificationsOpen((open) => !open)}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
            >
              ♧<i />
            </button>
            <span className="topbar-divider" />
            <button
              className="top-profile"
              type="button"
              onClick={() => setTopProfileOpen((open) => !open)}
              aria-expanded={topProfileOpen}
            >
              <span className="top-avatar">S</span>
              <span>
                <b>{accountTitle}</b>
                <small>{isPlatformAdmin ? "Platform account" : "Company account"}</small>
              </span>
              <span className="chevron">⌄</span>
            </button>
            {topProfileOpen && (
              <div className="top-profile-menu">
                <span>{accountEmail}</span>
                <button type="button" onClick={signOut}>Sign out</button>
              </div>
            )}
          </div>
        </header>
        <main className="main-content">{children}</main>
        <footer className="app-footer">
          <span>© 2026 Telemarketing Panel</span>
          <span>All rights reserved.</span>
        </footer>
      </div>
    </div>
  );
}
