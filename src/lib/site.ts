/** URL situs — env NEXT_PUBLIC_SITE_URL mengoverride nilai dari siteSettings (dokumen 07 §7). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.attack.or.id").replace(
  /\/$/,
  "",
);

/** Origin Umami self-hosted (kosong = analytics nonaktif) */
export const ANALYTICS_URL = process.env.NEXT_PUBLIC_ANALYTICS_URL ?? "";
export const ANALYTICS_ID = process.env.NEXT_PUBLIC_ANALYTICS_ID ?? "";
