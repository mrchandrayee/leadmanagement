import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PortalPageContent } from "@/components/portal/page-content";
import { PortalShell } from "@/components/portal/portal-shell";
import { companyStaticSlugs } from "@/lib/portal-data";

export function generateStaticParams() {
  return companyStaticSlugs.map((slug) => ({ company: "test", slug }));
}

export default function CompanyPortalPage({
  params,
}: {
  params: Promise<{ company: string; slug?: string[] }>;
}) {
  return (
    <Suspense fallback={<div className="portal-loading">Loading workspace…</div>}>
      {params.then(({ company, slug }) => (
        <CompanyPortalContent company={company} slug={slug ?? []} />
      ))}
    </Suspense>
  );
}

function CompanyPortalContent({
  company,
  slug,
}: {
  company: string;
  slug: string[];
}) {
  if (company !== "test") notFound();

  return (
    <PortalShell role="company">
      <PortalPageContent role="company" slug={slug} />
    </PortalShell>
  );
}
