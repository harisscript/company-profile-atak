import { cn } from "@/lib/utils";

/**
 * Section dengan tone brand. "navy" memasang variabel warna gelap (globals.css .tone-navy),
 * "light" memakai latar putih untuk konten panjang & data (komposisi 55/20/15/10).
 */
export function Section({
  tone = "light",
  className,
  containerClassName,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  tone?: "light" | "muted" | "navy";
  containerClassName?: string;
}) {
  return (
    <section
      className={cn(
        "relative py-16 md:py-28",
        tone === "navy" && "tone-navy bg-navy text-white",
        tone === "light" && "bg-white text-navy",
        tone === "muted" && "bg-neutral-50 text-navy",
        className,
      )}
      {...props}
    >
      <div
        className={cn("relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", containerClassName)}
      >
        {children}
      </div>
    </section>
  );
}

/** Label kecil kapital (pola "01 / FGD SYNTHESIS" di deck) */
export function Eyebrow({
  children,
  tone = "gold",
  className,
}: {
  children: React.ReactNode;
  tone?: "gold" | "red";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-eyebrow font-semibold uppercase",
        tone === "gold" ? "text-gold" : "text-red",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Garis aksen merah pendek di bawah judul */
export function AccentRule({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("block h-0.5 w-12 bg-red", className)} />;
}
