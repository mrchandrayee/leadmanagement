import type { ReactNode } from "react";
import { PortalShell } from "@/src/components/saarathi/portal-shell";

export default function DealershipLayout({ children }: { children: ReactNode }) {
  return <PortalShell portal="dealership">{children}</PortalShell>;
}
