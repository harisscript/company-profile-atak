import { cn } from "@/lib/utils";

/**
 * Motif "panah ke atas" + garis diagonal merah-emas (graphic language resmi, dokumen 04 §4.1).
 * Dekoratif → aria-hidden. Animasi "rise" otomatis mati bila prefers-reduced-motion.
 */
export function RisingArrow({
  className,
  animate = true,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none", animate && "animate-rise", className)}
    >
      <defs>
        <linearGradient id="ra-gold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-gold)" stopOpacity="0" />
          <stop offset="0.55" stopColor="var(--color-gold)" stopOpacity="0.85" />
          <stop offset="1" stopColor="var(--color-gold)" />
        </linearGradient>
        <linearGradient id="ra-red" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--color-red)" stopOpacity="0" />
          <stop offset="0.6" stopColor="var(--color-red)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--color-red)" />
        </linearGradient>
      </defs>
      {/* garis diagonal */}
      <path d="M40 600 L520 120 L548 148 L96 600 Z" fill="url(#ra-red)" />
      <path d="M120 600 L540 180 L556 196 L152 600 Z" fill="url(#ra-gold)" />
      <path d="M0 560 L470 90" stroke="var(--color-gold)" strokeOpacity="0.6" strokeWidth="3" />
      {/* kepala panah */}
      <path d="M600 0 L470 40 L520 82 L560 130 Z" fill="var(--color-gold)" />
    </svg>
  );
}
