import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pengganti konten yang belum tersedia — JANGAN diisi data rekaan (dokumen 06 §5).
 */
export function EmptyState({
  title,
  description,
  tone = "light",
  children,
  className,
}: {
  title: string;
  description?: string;
  tone?: "light" | "navy";
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 rounded-lg border border-dashed p-6",
        tone === "light" ? "border-neutral-300 bg-neutral-50" : "border-white/20 bg-navy-800",
        className,
      )}
    >
      <Clock
        aria-hidden="true"
        className={cn("size-5", tone === "light" ? "text-red" : "text-gold")}
      />
      <p className="font-semibold">{title}</p>
      {description && (
        <p className={cn("text-sm", tone === "light" ? "text-neutral-500" : "text-neutral-300")}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
