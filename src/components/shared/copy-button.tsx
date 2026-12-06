"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex h-10 items-center gap-2 rounded-md border px-3 text-sm font-semibold transition-colors";

/** Salin teks ke clipboard (boilerplate, sitasi, hashtag) */
export function CopyButton({
  text,
  label = "Salin",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }}
      className={cn(base, "border-neutral-200 bg-white text-navy hover:border-red", className)}
    >
      {done ? (
        <Check aria-hidden="true" className="size-4 text-success" />
      ) : (
        <Copy aria-hidden="true" className="size-4" />
      )}
      <span aria-live="polite">{done ? "Tersalin" : label}</span>
    </button>
  );
}

/**
 * Bagikan via Web Share API (tanpa skrip share pihak ketiga — dokumen 03 §7.2);
 * fallback: salin tautan.
 */
export function ShareButton({ title, className }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        const url = window.location.href.split("?")[0]!;
        if (navigator.share) {
          try {
            await navigator.share({ title, url });
          } catch {
            /* dibatalkan pengguna */
          }
          return;
        }
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={cn(base, "border-neutral-200 bg-white text-navy hover:border-red", className)}
    >
      <Share2 aria-hidden="true" className="size-4" />
      <span aria-live="polite">{copied ? "Tautan tersalin" : "Bagikan"}</span>
    </button>
  );
}
