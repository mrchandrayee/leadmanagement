import type { ReactNode } from "react";
import { PortalShell } from "@/components/saarathi/portal-shell";
export default function RootLayout({children}:{children:ReactNode}) { return <PortalShell>{children}</PortalShell>; }
