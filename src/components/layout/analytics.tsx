import Script from "next/script";
import { ANALYTICS_ID, ANALYTICS_URL } from "@/lib/site";

/**
 * Umami self-hosted, cookieless (dokumen 05 §3.1). HANYA dirender di root layout (site) —
 * area /lapor memakai root layout terpisah sehingga skrip ini tidak pernah dimuat di sana.
 */
export function Analytics() {
  if (!ANALYTICS_URL || !ANALYTICS_ID) return null;
  return (
    <Script
      src={`${ANALYTICS_URL.replace(/\/$/, "")}/script.js`}
      data-website-id={ANALYTICS_ID}
      data-do-not-track="true"
      strategy="afterInteractive"
    />
  );
}
