import { Hero } from "@/components/sections/hero";
import {
  ActiveCampaign,
  Approach,
  CoreMessageBand,
  FeatureCardGrid,
  LatestContent,
  ProofPrograms,
  WhyNow,
} from "@/components/sections/home-sections";
import { JsonLd } from "@/components/shared/json-ld";
import {
  getCampaigns,
  getContentList,
  getContextStats,
  getFeatureCards,
  getOrganization,
  getPrograms,
  getSiteSettings,
} from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Home — struktur mengikuti docs/planning/03-sitemap-spesifikasi-halaman.md §2 (Fase 1: inti) */
export default async function HomePage() {
  const [site, cards, org, programs, stats, articles, insights, activeCampaigns] =
    await Promise.all([
      getSiteSettings(),
      getFeatureCards(),
      getOrganization(),
      getPrograms(),
      getContextStats(),
      getContentList("artikel"),
      getContentList("data_insight"),
      getCampaigns({ active: true }),
    ]);
  const latest = [...articles, ...insights].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return (
    <>
      <Hero hero={site.hero} />
      <FeatureCardGrid cards={cards} />
      <CoreMessageBand message={org.brandCore.coreMessage} />
      <WhyNow org={org} stats={stats} />
      <ProofPrograms programs={programs} />
      <Approach org={org} />
      <ActiveCampaign campaign={activeCampaigns[0]} />
      <LatestContent docs={latest} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NGO",
          name: "ATTACK",
          alternateName: org.acronymExpansion,
          legalName: org.legalName,
          url: SITE_URL,
          logo: `${SITE_URL}/brand/download/logo-symbol-on-light.png`,
          slogan: org.brandCore.coreMessage,
          description: org.brandCore.positioningStatement,
          address: {
            "@type": "PostalAddress",
            streetAddress: org.address.street,
            addressLocality: org.address.city,
            addressRegion: org.address.province,
            postalCode: org.address.postalCode,
            addressCountry: "ID",
          },
          sameAs: site.social.map((s) => s.url),
        }}
      />
    </>
  );
}
