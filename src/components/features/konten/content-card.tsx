import Link from "next/link";
import { FileDown } from "lucide-react";
import type { ExplorerDoc } from "@/lib/content-query";
import { formatDate } from "@/lib/format";
import { CONTENT_CATEGORY_LABEL, SECTION_PATH } from "@/lib/labels";
import { asset } from "@/lib/site";

/** Kartu konten untuk listing artikel, data & insight, dan siaran pers */
export function ContentCard({ doc }: { doc: Omit<ExplorerDoc, "authors" | "year"> }) {
  return (
    <Link
      href={`${SECTION_PATH[doc.section]}/${doc.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white hover:border-red"
    >
      {doc.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element -- gambar lokal, dimensi eksplisit
        <img
          src={asset(doc.coverImage.src)}
          alt={doc.coverImage.alt}
          width={doc.coverImage.width}
          height={doc.coverImage.height}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-navy px-2.5 py-0.5 font-semibold text-gold">
            {CONTENT_CATEGORY_LABEL[doc.category]}
          </span>
          <time dateTime={doc.publishedAt} className="text-neutral-500">
            {formatDate(doc.publishedAt)}
          </time>
        </div>
        <h3 className="text-lg leading-snug font-extrabold group-hover:text-red">{doc.title}</h3>
        <p className="line-clamp-3 flex-1 text-sm text-neutral-800">{doc.abstract}</p>
        <p className="flex items-center gap-3 text-xs text-neutral-500">
          {doc.readingTime && <span>{doc.readingTime} menit baca</span>}
          {doc.hasFile && (
            <span className="inline-flex items-center gap-1">
              <FileDown aria-hidden="true" className="size-3.5" /> PDF
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
