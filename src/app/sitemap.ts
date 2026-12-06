import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Sitemap dinamis (dokumen 05 §4.2).
 * Fase 1: hanya halaman yang sudah dibangun. Saat halaman program/artikel/kampanye dibuat (Fase 2–3),
 * tambahkan entri dari repository layer (getPrograms, getContent, getCampaigns) di sini.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/lapor`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
