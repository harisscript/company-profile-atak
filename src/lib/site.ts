/** URL situs — env NEXT_PUBLIC_SITE_URL mengoverride nilai dari siteSettings (dokumen 07 §7). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.attack.or.id").replace(
  /\/$/,
  "",
);

/** Origin Umami self-hosted (kosong = analytics nonaktif) */
export const ANALYTICS_URL = process.env.NEXT_PUBLIC_ANALYTICS_URL ?? "";
export const ANALYTICS_ID = process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "";

/**
 * Mode PRATINJAU GitHub Pages (scripts/build-pages-preview.mjs): static export di subpath
 * `/company-profile-atak`, noindex, tanpa header keamanan server & tanpa proxy /lapor.
 * Build produksi (Docker/VPS) tidak menyetel variabel ini → semua di bawah tidak berefek.
 */
export const IS_PAGES_PREVIEW = process.env.NEXT_PUBLIC_PAGES_PREVIEW === "1";
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** Path aset lokal di /public (gambar, PDF, video) → diberi basePath bila ada. URL https:// apa adanya. */
export const asset = (path: string) =>
  BASE_PATH && path.startsWith("/") && !path.startsWith("//") ? `${BASE_PATH}${path}` : path;
