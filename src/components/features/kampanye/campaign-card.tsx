import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Campaign } from "@/types";
import { asset } from "@/lib/site";

export function campaignStatus(c: Pick<Campaign, "periodStart" | "periodEnd">, today: string) {
  if (c.periodStart > today) return "Segera";
  if (c.periodEnd && c.periodEnd < today) return "Selesai";
  return "Aktif";
}

/** Kartu kampanye bergaya poster (headline kapital + highlight merah) */
export function CampaignCard({ campaign: c, status }: { campaign: Campaign; status: string }) {
  const [before, after] = c.highlight ? c.headline.split(c.highlight) : [c.headline, ""];
  return (
    <Link
      href={`/kampanye/${c.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-navy-800 text-white hover:border-gold/70"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- key visual lokal */}
      <img
        src={asset(c.keyVisual.src)}
        alt={c.keyVisual.alt}
        width={c.keyVisual.width}
        height={c.keyVisual.height}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs font-semibold text-gold uppercase">
          {status} · {formatDate(c.periodStart)}
        </p>
        <h3 className="font-heading text-xl font-extrabold uppercase">
          {before}
          {c.highlight && <span className="text-red">{c.highlight}</span>}
          {after}
        </h3>
        <p className="flex-1 text-sm text-neutral-300">{c.summary}</p>
      </div>
    </Link>
  );
}
