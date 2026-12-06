import type { MetadataRoute } from "next";

/**
 * Web App Manifest (dokumen 05 §4). Situs company profile — bukan PWA (tanpa service worker),
 * manifest dipakai untuk nama, warna, & ikon saat ditambahkan ke layar utama.
 * Ikon dibuat oleh scripts/build-brand-assets.mjs.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "ATTACK — Aksi Talenta Anti Korupsi",
    short_name: "ATTACK",
    description:
      "Gerakan edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.",
    lang: "id",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "minimal-ui",
    background_color: "#0A1426",
    theme_color: "#0A1426",
    categories: ["education", "government", "news"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
