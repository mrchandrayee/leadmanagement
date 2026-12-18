import type { ReactNode } from "react";
import { PortalShell } from "@/src/components/saarathi/portal-shell";

export default function SaaSAdminLayout({ children }: { children: ReactNode }) {
  return <PortalShell portal="saas-admin">{children}</PortalShell>;
}
