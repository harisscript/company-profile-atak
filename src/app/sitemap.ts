import type { MetadataRoute } from "next";
import { getCampaignSlugs, getContentSlugs, getEventSlugs, getPrograms } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * Sitemap dinamis dari repository layer (dokumen 05 §4.2).
 * /lapor/latihan sengaja tidak dicantumkan (noindex).
 */
const STATIC: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/tentang", priority: 0.8, freq: "monthly" },
  { path: "/tentang/manifesto", priority: 0.7, freq: "monthly" },
  { path: "/tentang/struktur", priority: 0.6, freq: "monthly" },
  { path: "/tentang/legalitas", priority: 0.6, freq: "monthly" },
  { path: "/transparansi", priority: 0.7, freq: "monthly" },
  { path: "/program", priority: 0.9, freq: "monthly" },
  { path: "/kegiatan", priority: 0.8, freq: "weekly" },
  { path: "/artikel", priority: 0.8, freq: "weekly" },
  { path: "/data-insight", priority: 0.8, freq: "weekly" },
  { path: "/kampanye", priority: 0.8, freq: "weekly" },
  { path: "/media", priority: 0.6, freq: "monthly" },
  { path: "/gabung", priority: 0.8, freq: "monthly" },
  { path: "/kontak", priority: 0.5, freq: "yearly" },
  { path: "/kebijakan-privasi", priority: 0.3, freq: "yearly" },
  { path: "/cek-integritas-pemimpin", priority: 0.9, freq: "monthly" },
  { path: "/lapor", priority: 0.6, freq: "monthly" },
  { path: "/lapor/keamanan-digital", priority: 0.5, freq: "yearly" },
];

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, eventSlugs, articles, insights, releases, campaigns] = await Promise.all([
    getPrograms(),
    getEventSlugs(),
    getContentSlugs("artikel"),
    getContentSlugs("data_insight"),
    getContentSlugs("siaran_pers"),
    getCampaignSlugs(),
  ]);
  const dyn = (prefix: string, slugs: string[], priority: number) =>
    slugs.map((slug) => ({
      url: `${SITE_URL}${prefix}/${slug}`,
      changeFrequency: "monthly" as const,
      priority,
    }));
  return [
    ...STATIC.map((s) => ({
      url: `${SITE_URL}${s.path === "/" ? "/" : s.path}`,
      changeFrequency: s.freq,
      priority: s.priority,
    })),
    ...programs.map((p) => ({
      url: `${SITE_URL}/program/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...dyn("/kegiatan", eventSlugs, 0.6),
    ...dyn("/artikel", articles, 0.7),
    ...dyn("/data-insight", insights, 0.7),
    ...dyn("/media/siaran-pers", releases, 0.6),
    ...dyn("/kampanye", campaigns, 0.7),
  ];
}
