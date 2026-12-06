import { Hero } from "@/components/sections/hero";
import {
  ActiveCampaign,
  Approach,
  CoreMessageBand,
  FeatureCardGrid,
  ImpactStatsBar,
  LatestContent,
  PartnerLogos,
  ProofPrograms,
  UpcomingEvents,
  WhyNow,
} from "@/components/sections/home-sections";
import { JsonLd } from "@/components/shared/json-ld";
import {
  getCampaigns,
  getContentList,
  getContextStats,
  getEvents,
  getFeatureCards,
  getOrganization,
  getParticipationStats,
  getPartners,
  getPrograms,
  getSiteSettings,
} from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Home — struktur mengikuti docs/planning/03-sitemap-spesifikasi-halaman.md §2 — section opsional tampil otomatis bila datanya ada */
export default async function HomePage() {
  const [
    site,
    cards,
    org,
    programs,
    stats,
    impact,
    articles,
    insights,
    activeCampaigns,
    upcoming,
    partners,
  ] = await Promise.all([
    getSiteSettings(),
    getFeatureCards(),
    getOrganization(),
    getPrograms(),
    getContextStats(),
    getParticipationStats(),
    getContentList("artikel"),
    getContentList("data_insight"),
    getCampaigns({ active: true }),
    getEvents({ when: "upcoming" }),
    getPartners(),
  ]);
  const latest = [...articles, ...insights].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return (
    <>
      <Hero hero={site.hero} />
      <FeatureCardGrid cards={cards} />
      <ImpactStatsBar stats={impact} />
      <CoreMessageBand message={org.brandCore.coreMessage} />
      <WhyNow org={org} stats={stats} />
      <ProofPrograms programs={programs} />
      <Approach org={org} />
      <ActiveCampaign campaign={activeCampaigns[0]} />
      <UpcomingEvents events={upcoming} />
      <LatestContent docs={latest} />
      <PartnerLogos partners={partners} />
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
