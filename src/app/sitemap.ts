import type { MetadataRoute } from "next";
import { getEventSlugs, getPrograms } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/**
 * Sitemap dinamis dari repository layer (dokumen 05 §4.2).
 * Hanya halaman yang sudah dibangun; tambahkan route Fase 3–4 (artikel, data-insight, kampanye,
 * media, cek-integritas-pemimpin) saat halamannya dibuat.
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
  { path: "/gabung", priority: 0.8, freq: "monthly" },
  { path: "/kontak", priority: 0.5, freq: "yearly" },
  { path: "/kebijakan-privasi", priority: 0.3, freq: "yearly" },
  { path: "/lapor", priority: 0.6, freq: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, eventSlugs] = await Promise.all([getPrograms(), getEventSlugs()]);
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
    ...eventSlugs.map((slug) => ({
      url: `${SITE_URL}/kegiatan/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
