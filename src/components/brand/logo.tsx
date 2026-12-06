import { cn } from "@/lib/utils";
import { BRAND_ASSETS } from "@/lib/brand-assets.generated";
import { asset } from "@/lib/site";

/**
 * Logo ATTACK — dari file RESMI (public/brand, dihasilkan scripts/build-brand-assets.mjs).
 * Aturan brand (dokumen 04 §2): lebar minimum 120px, clear space = tinggi huruf "A",
 * tanpa filter/transform/shadow, versi sesuai latar.
 *
 * Memakai <img> biasa (bukan next/image): next/image menambahkan atribut style inline
 * yang diblokir CSP ketat di area /lapor (ADR-010).
 */

export type LogoLockup = "horizontal" | "stacked" | "symbol";
/** on-dark = untuk latar navy/gelap (teks putih); on-light = untuk latar terang (teks navy) */
export type LogoTone = "on-dark" | "on-light";

export const LOGO_MIN_WIDTH = 120;

export function Logo({
  lockup = "horizontal",
  tone = "on-dark",
  width = 160,
  priority,
  className,
}: {
  lockup?: LogoLockup;
  tone?: LogoTone;
  width?: number;
  priority?: boolean;
  className?: string;
}) {
  const name = `logo-${lockup}-${tone}` as const;
  const dims = BRAND_ASSETS[name];
  // Simbol berdiri sendiri boleh lebih kecil (favicon/ikon); wordmark wajib ≥ 120px
  const min = lockup === "symbol" ? 32 : LOGO_MIN_WIDTH;
  if (process.env.NODE_ENV !== "production" && width < min) {
    console.warn(`[Logo] lebar ${width}px < minimum ${min}px (aturan brand)`);
  }
  const w = Math.max(width, min);
  const h = Math.round((dims.height / dims.width) * w);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- lihat komentar di atas
    <img
      src={asset(`/brand/${name}.png`)}
      srcSet={`${asset(`/brand/${name}.png`)} 1x, ${asset(`/brand/${name}@2x.png`)} 2x`}
      alt="ATTACK"
      width={w}
      height={h}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      // padding = clear space (± tinggi huruf "A")
      className={cn("box-content shrink-0 p-[0.25em] select-none", className)}
    />
  );
}
