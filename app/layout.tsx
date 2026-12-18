import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Saarathi Motors | Dealership CRM",
  description: "Saarathi Motors dealership operations workspace",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
