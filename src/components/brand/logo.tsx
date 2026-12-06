import { cn } from "@/lib/utils";

/**
 * Logo ATTACK — SELALU dari file SVG resmi di /public/brand (dokumen 04 §2).
 * Aturan: lebar minimum 120px, clear space = tinggi huruf "A", tanpa filter/transform/shadow.
 *
 * Memakai <img> biasa (bukan next/image): SVG tidak perlu dioptimasi, dan next/image
 * menambahkan atribut style inline yang diblokir CSP ketat di area /lapor.
 */

type Variant = "full-color" | "white" | "dark";

const SRC: Record<Variant, string> = {
  "full-color": "/brand/logo-horizontal-full-color.svg",
  white: "/brand/logo-horizontal-white.svg",
  dark: "/brand/logo-horizontal-dark.svg",
};

/** Rasio file horizontal 360×80 */
const RATIO = 80 / 360;
export const LOGO_MIN_WIDTH = 120;

export function Logo({
  variant = "full-color",
  width = 160,
  priority,
  className,
}: {
  variant?: Variant;
  width?: number;
  priority?: boolean;
  className?: string;
}) {
  if (process.env.NODE_ENV !== "production" && width < LOGO_MIN_WIDTH) {
    console.warn(`[Logo] lebar ${width}px < minimum ${LOGO_MIN_WIDTH}px (aturan brand)`);
  }
  const w = Math.max(width, LOGO_MIN_WIDTH);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- lihat komentar di atas
    <img
      src={SRC[variant]}
      alt="ATTACK"
      width={w}
      height={Math.round(w * RATIO)}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      // padding = clear space (± tinggi huruf "A" ≈ 0.25 × tinggi logo)
      className={cn("box-content shrink-0 p-[0.25em] select-none", className)}
      draggable={false}
    />
  );
}
