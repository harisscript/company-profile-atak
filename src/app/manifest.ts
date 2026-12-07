import type { MetadataRoute } from "next";
import { asset } from "@/lib/site";

/**
 * Web App Manifest (dokumen 05 §4). Situs company profile — bukan PWA (tanpa service worker),
 * manifest dipakai untuk nama, warna, & ikon saat ditambahkan ke layar utama.
 * Ikon dibuat oleh scripts/build-brand-assets.mjs.
 */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: asset("/"),
    name: "ATTACK — Aksi Talenta Anti Korupsi",
    short_name: "ATTACK",
    description:
      "Wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.",
    lang: "id",
    dir: "ltr",
    start_url: asset("/"),
    scope: asset("/"),
    display: "minimal-ui",
    background_color: "#0A1426",
    theme_color: "#0A1426",
    categories: ["education", "government", "news"],
    icons: [
      { src: asset("/icons/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: asset("/icons/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: asset("/icons/icon-maskable-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
