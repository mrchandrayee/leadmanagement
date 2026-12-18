import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Telemarketing Panel",
  description:
    "A local recreation of the Telemarketing Panel company and SaaS admin demos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
