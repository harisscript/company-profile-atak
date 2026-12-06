import type { DataSource } from "@/types";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Wajib menyertai setiap angka publik (guardrail "berbasis data & nilai") */
export function SourceNote({ source, className }: { source: DataSource; className?: string }) {
  const label = source.url ? (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2"
    >
      {source.label}
    </a>
  ) : (
    source.label
  );
  return (
    <p className={cn("text-xs opacity-70", className)}>
      Sumber: {label} · Data per {formatDate(source.asOf)}
    </p>
  );
}
