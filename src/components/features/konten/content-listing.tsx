import { Suspense } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import type { ExplorerDoc } from "@/lib/content-query";
import { PAGE_SIZE } from "@/lib/content-query";
import type { ContentCategory, ContentTheme } from "@/types";
import { ContentCard } from "./content-card";
import { ContentExplorer } from "./content-explorer";

/**
 * Listing dengan progressive enhancement: tanpa JS (atau sebelum hydrate) tampil daftar terbaru;
 * setelah hydrate, explorer interaktif mengambil alih (dokumen 03 §5).
 */
export function ContentListing(props: {
  docs: ExplorerDoc[];
  categories: readonly ContentCategory[];
  themes: readonly ContentTheme[];
  emptyTitle: string;
  emptyDescription: string;
}) {
  const fallback = props.docs.length ? (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {props.docs.slice(0, PAGE_SIZE).map((d) => (
        <li key={d.id}>
          <ContentCard doc={d} />
        </li>
      ))}
    </ul>
  ) : (
    <EmptyState title={props.emptyTitle} description={props.emptyDescription} />
  );
  return (
    <Suspense fallback={fallback}>
      <ContentExplorer {...props} />
    </Suspense>
  );
}
