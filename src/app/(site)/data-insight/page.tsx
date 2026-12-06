import type { Metadata } from "next";
import { ContentListing } from "@/components/features/konten/content-listing";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { SourceNote } from "@/components/shared/source-note";
import { getContentList, getContextStats } from "@/lib/content";
import { contentTheme, INSIGHT_CATEGORIES } from "@/lib/schemas";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Data & Insight",
  description:
    "Riset ringan, policy brief, fact sheet, infografis, dan Kaleidoskop Integritas — pilar Science ATTACK.",
  path: "/data-insight",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §6 */
export default async function DataInsightPage() {
  const [docs, stats] = await Promise.all([getContentList("data_insight"), getContextStats()]);
  return (
    <>
      <PageHeader
        eyebrow="Pilar Science"
        title="Data & Insight"
        description="Data bicara. Kita jernihkan. Setiap angka disertai sumber dan tanggal datanya."
        crumbs={[{ label: "Data & Insight", href: "/data-insight" }]}
      >
        {stats.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.id}>
                <p className="text-4xl font-extrabold text-gold">{s.value}</p>
                <p className="text-sm text-white/80">{s.label}</p>
              </div>
            ))}
            <SourceNote source={stats[0]!.source} className="w-full text-neutral-300" />
          </div>
        )}
      </PageHeader>
      <Section tone="light">
        <ContentListing
          docs={docs}
          categories={INSIGHT_CATEGORIES}
          themes={contentTheme.options}
          emptyTitle="Publikasi data pertama segera terbit"
          emptyDescription="Fact sheet, policy brief, dan Kaleidoskop Integritas akan dipublikasikan di sini beserta sumber datanya."
        />
      </Section>
    </>
  );
}
