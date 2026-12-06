import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getForm } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { ExternalFormId } from "@/types";
import { ANALYTICS_EVENT, trackAttrs } from "@/lib/analytics";

const PROVIDER_LABEL = {
  tally: "Tally",
  google_forms: "Google Forms",
  other: "pihak ketiga",
} as const;

/**
 * Tombol CTA partisipasi (ADR-007): membuka form eksternal di tab baru + catatan privasi.
 * Bila form belum dibuka → tombol nonaktif "Segera dibuka". Bila `href` diberikan → link internal.
 */
export async function CtaButton({
  label,
  formId,
  href,
  variant = "brand",
  tone = "light",
  showNote = true,
  className,
}: {
  label: string;
  formId?: ExternalFormId;
  href?: string;
  variant?: "brand" | "outline-light" | "secondary" | "gold";
  tone?: "light" | "navy";
  showNote?: boolean;
  className?: string;
}) {
  const noteClass = cn("text-xs", tone === "light" ? "text-neutral-500" : "text-neutral-300");

  if (!formId && href) {
    return (
      <Button asChild variant={variant} size="cta" className={className}>
        <Link href={href}>
          {label}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    );
  }
  if (!formId) return null;

  const form = await getForm(formId);
  if (!form.isOpen || !form.url) {
    return (
      <div className="space-y-1.5">
        <Button variant={variant} size="cta" disabled className={className}>
          {label}
        </Button>
        {showNote && <p className={noteClass}>Pendaftaran segera dibuka.</p>}
      </div>
    );
  }
  return (
    <div className="space-y-1.5">
      <Button asChild variant={variant} size="cta" className={className}>
        <a
          href={form.url}
          target="_blank"
          rel="noopener noreferrer"
          {...trackAttrs(ANALYTICS_EVENT.formCtaClick, { form: formId })}
        >
          {label}
          <ArrowUpRight aria-hidden="true" />
          <span className="sr-only">
            (membuka formulir {PROVIDER_LABEL[form.provider]} di tab baru)
          </span>
        </a>
      </Button>
      {showNote && (
        <p className={noteClass}>
          Formulir dikelola oleh {PROVIDER_LABEL[form.provider]}. Data yang diminta:{" "}
          {form.privacyNote}
        </p>
      )}
    </div>
  );
}
