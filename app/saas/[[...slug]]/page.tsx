import { Suspense } from "react";
import { PortalPageContent } from "@/components/portal/page-content";
import { PortalShell } from "@/components/portal/portal-shell";
import { adminStaticSlugs } from "@/lib/portal-data";

export function generateStaticParams() {
  return adminStaticSlugs.map((slug) => ({ slug }));
}

export default function AdminPortalPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  return (
    <Suspense fallback={<div className="portal-loading">Loading platform…</div>}>
      {params.then(({ slug }) => <AdminPortalContent slug={slug ?? []} />)}
    </Suspense>
  );
}

function AdminPortalContent({ slug }: { slug: string[] }) {
  return (
    <PortalShell role="admin">
      <PortalPageContent role="admin" slug={slug} />
    </PortalShell>
  );
}
