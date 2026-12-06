/**
 * Event analytics Umami (dokumen 05 §3.1) — cookieless, self-hosted, HANYA di layout (site).
 * Mengukur indikator Brand Strategy: klik CTA form (Engagement), pengguna checklist
 * (Program Adoption), unduhan materi kampanye & data.
 *
 * Aturan privasi: properti event hanya berisi identitas MATERI (id form, path file) —
 * tidak pernah isian pengguna, jawaban checklist, atau data pribadi.
 * Di /lapor skrip Umami tidak dimuat, sehingga atribut di bawah tidak berefek apa pun.
 */

export const ANALYTICS_EVENT = {
  formCtaClick: "form_cta_click",
  fileDownload: "file_download",
  checklistCompleted: "checklist_completed",
} as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENT)[keyof typeof ANALYTICS_EVENT];

type DataAttrs = Record<`data-umami-event${string}`, string>;

/**
 * Atribut `data-umami-event` untuk elemen yang diklik (dibaca otomatis oleh skrip Umami,
 * tanpa JavaScript tambahan — aman di Server Component).
 */
export function trackAttrs(event: AnalyticsEvent, props: Record<string, string> = {}): DataAttrs {
  const attrs: DataAttrs = { "data-umami-event": event };
  for (const [k, v] of Object.entries(props)) {
    const key = k.toLowerCase().replace(/[^a-z0-9_-]/g, "");
    if (key) attrs[`data-umami-event-${key}`] = v.slice(0, 200);
  }
  return attrs;
}

/** Atribut untuk tautan unduhan; `file` = path publik materi (bukan data pengguna) */
export const downloadAttrs = (file: string, kind: string) =>
  trackAttrs(ANALYTICS_EVENT.fileDownload, { file, kind });

/** Pelacakan dari kode client (mis. checklist selesai). Tanpa properti = tanpa isi jawaban. */
export function trackEvent(event: AnalyticsEvent) {
  if (typeof window !== "undefined") window.umami?.track(event);
}

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}
