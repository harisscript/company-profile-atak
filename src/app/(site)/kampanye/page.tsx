import type { Metadata } from "next";
import { campaignStatus, CampaignCard } from "@/components/features/kampanye/campaign-card";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { getCampaigns, getSiteSettings } from "@/lib/content";
import { todayISO } from "@/lib/events";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kampanye Publik",
  description:
    "Kampanye nilai integritas ATTACK yang non-partisan — ikuti, unduh materinya, dan sebarkan.",
  path: "/kampanye",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §8 */
export default async function KampanyePage() {
  const [campaigns, site] = await Promise.all([getCampaigns(), getSiteSettings()]);
  const today = todayISO();

  return (
    <>
      <PageHeader
        eyebrow="Kampanye publik"
        title="Berani tolak korupsi, berani perbaiki negeri"
        description="Kampanye nilai — bukan kampanye politik. Kami tidak menyebut, mendukung, atau menolak tokoh maupun partai."
        crumbs={[{ label: "Kampanye", href: "/kampanye" }]}
      >
        <p className="mt-4 text-sm font-semibold text-gold">{site.hashtags.join("  ")}</p>
      </PageHeader>
      <Section tone="navy" className="pt-0! md:pt-0!">
        {campaigns.length ? (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c) => (
              <li key={c.id}>
                <CampaignCard campaign={c} status={campaignStatus(c, today)} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            tone="navy"
            title="Kampanye pertama segera diluncurkan"
            description="Materi kampanye — poster, carousel, dan ajakan aksi — akan tersedia di sini untuk diunduh dan dibagikan."
          />
        )}
      </Section>
    </>
  );
}
