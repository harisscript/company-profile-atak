import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/brand/icon";
import { PROGRAM_STATUS_LABEL, STRATEGIC_ROLE_LABEL } from "@/lib/labels";
import { cn } from "@/lib/utils";
import type { Program } from "@/types";

/** Kartu program — navy, atau merah untuk program highlight (KALEIDOSKOP), seperti slide Strategy */
export function ProgramCard({ program: p }: { program: Program }) {
  const hl = p.highlight;
  return (
    <Link
      href={`/program/${p.slug}`}
      className={cn(
        "group flex h-full flex-col gap-4 rounded-lg border p-6 transition-transform hover:-translate-y-0.5",
        hl ? "border-red bg-red text-white" : "border-white/10 bg-navy-800 text-white",
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("text-sm font-bold", hl ? "text-white" : "text-gold")}>{p.number}</span>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
            hl ? "bg-navy text-white" : "bg-white/10 text-gold",
          )}
        >
          {PROGRAM_STATUS_LABEL[p.programStatus]}
        </span>
      </div>
      <Icon name={p.icon} className={cn("size-8", hl ? "text-white" : "text-gold")} />
      <h3 className="text-2xl font-extrabold">{p.title}</h3>
      {p.subtitle && <p className="-mt-2 font-semibold">{p.subtitle}</p>}
      <p className={cn("flex-1 text-sm", hl ? "text-white" : "text-neutral-300")}>{p.tagline}</p>
      <p className={cn("text-xs uppercase", hl ? "text-white" : "text-neutral-300")}>
        {STRATEGIC_ROLE_LABEL[p.strategicRole]}
      </p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold">
        Lihat program
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
