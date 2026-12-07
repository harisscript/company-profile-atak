import type { NextConfig } from "next";

/**
 * Konfigurasi Next.js — lihat docs/planning/05-keamanan-privasi-seo.md & 07-docker-deployment.md.
 *
 * ADR-010: `cacheComponents` / `partialPrefetching` sengaja TIDAK diaktifkan:
 *  - situs murni statis dari data lokal (src/data), tidak butuh component caching;
 *  - nonce-based CSP untuk /lapor tidak kompatibel dengan Partial Prerendering;
 *  - React <Activity> (aktif bersama cacheComponents) mempertahankan state halaman
 *    setelah navigasi — tidak diinginkan untuk isian latihan laporan di /lapor/latihan.
 */

const isDev = process.env.NODE_ENV === "development";

/** Origin analytics self-hosted (Umami). Kosong = analytics nonaktif. */
const analyticsOrigin = process.env.NEXT_PUBLIC_ANALYTICS_URL
  ? new URL(process.env.NEXT_PUBLIC_ANALYTICS_URL).origin
  : "";

/** CSP statis untuk halaman SSG (Tingkat A). /lapor memakai CSP nonce dari src/proxy.ts (Tingkat B). */
const staticCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${analyticsOrigin ? ` ${analyticsOrigin}` : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${analyticsOrigin ? ` ${analyticsOrigin}` : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "worker-src 'self'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "no-referrer" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  experimental: {
    // Diperlukan karena ada dua root layout: (site) dan (secure) — lihat src/app/global-not-found.tsx
    globalNotFound: true,
  },
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        // Semua path KECUALI /lapor dan /lapor/* (CSP-nya dari proxy.ts)
        source: "/((?!lapor(?:/|$)).*)",
        headers: [...securityHeaders, { key: "Content-Security-Policy", value: staticCsp }],
      },
      {
        source: "/lapor",
        headers: [...securityHeaders, { key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/lapor/:path*",
        headers: [...securityHeaders, { key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/documents/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/gabung-aktivitas", destination: "/gabung", permanent: false },
      // Tautan lama (sebelum istilah "Gerakan" → "Aktivitas"); tetap dilayani agar materi cetak/sosial lama tidak rusak.
      { source: "/gabung-gerakan", destination: "/gabung", permanent: true },
      { source: "/cek", destination: "/cek-integritas-pemimpin", permanent: false },
      { source: "/kelas", destination: "/program/integrity-class", permanent: false },
      { source: "/manifesto", destination: "/tentang/manifesto", permanent: true },
      { source: "/cara-melapor", destination: "/lapor", permanent: true },
      { source: "/cara-melapor/:path*", destination: "/lapor/:path*", permanent: true },
      { source: "/publikasi", destination: "/data-insight", permanent: true },
      { source: "/publikasi/:path*", destination: "/data-insight/:path*", permanent: true },
    ];
  },
};

/**
 * Mode PRATINJAU GitHub Pages (scripts/build-pages-preview.mjs) — BUKAN untuk produksi.
 * Static export di subpath; header, redirect, proxy (/lapor nonce), dan standalone tidak berlaku.
 */
const isPagesPreview = process.env.NEXT_PUBLIC_PAGES_PREVIEW === "1";
const pagesPreviewConfig: NextConfig = {
  ...nextConfig,
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { ...nextConfig.images, unoptimized: true },
  headers: undefined,
  redirects: undefined,
};

export default isPagesPreview ? pagesPreviewConfig : nextConfig;
