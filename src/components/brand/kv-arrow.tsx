import { cn } from "@/lib/utils";
import { BRAND_ASSETS } from "@/lib/brand-assets.generated";
import { asset } from "@/lib/site";

/**
 * Key visual resmi "panah ke atas" merah-emas (VEKTOR KV dari Brand Identity).
 * Dekoratif → alt kosong & aria-hidden. Animasi "rise" mati otomatis bila prefers-reduced-motion.
 */
export function KvArrow({
  className,
  animate = true,
  priority = false,
}: {
  className?: string;
  animate?: boolean;
  priority?: boolean;
}) {
  const { width, height } = BRAND_ASSETS.kv;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- gambar dekoratif, lihat logo.tsx
    <img
      src={asset("/brand/kv-arrow-768.webp")}
      srcSet={`${asset("/brand/kv-arrow-768.webp")} 768w, ${asset("/brand/kv-arrow-1536.webp")} 1536w`}
      sizes="(min-width: 768px) 34rem, 22rem"
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "low" : undefined}
      decoding="async"
      draggable={false}
      className={cn("pointer-events-none select-none", animate && "animate-rise", className)}
    />
  );
}
