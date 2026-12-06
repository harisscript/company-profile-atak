import Fuse from "fuse.js";
import type { ContentCategory, ContentSummary, ContentTheme } from "@/types";

/**
 * Logika pencarian & filter konten (dokumen 03 §5–6). Murni & aman dipakai di client
 * maupun unit test. State disinkronkan ke URL agar hasil dapat dibagikan.
 */

export type ExplorerDoc = ContentSummary & { authors: string[]; year: number };

export type SortKey = "terbaru" | "terlama" | "judul";

export type ExplorerState = {
  q: string;
  kategori?: ContentCategory;
  tema?: ContentTheme;
  tahun?: number;
  /** Slug tag (lihat `tags` di skema konten) */
  tag?: string;
  urut: SortKey;
  hal: number;
};

export const PAGE_SIZE = 9;

const SORTS: SortKey[] = ["terbaru", "terlama", "judul"];

/** Parse URLSearchParams → state. Nilai tidak valid diabaikan (fallback default). */
export function parseExplorerState(
  params: URLSearchParams,
  allowed: { categories: readonly string[]; themes: readonly string[]; tags?: readonly string[] },
): ExplorerState {
  const kategori = params.get("kategori") ?? undefined;
  const tema = params.get("tema") ?? undefined;
  const tahun = Number(params.get("tahun"));
  const tag = params.get("tag") ?? undefined;
  const urut = params.get("urut") as SortKey;
  const hal = Number(params.get("hal"));
  return {
    q: (params.get("q") ?? "").slice(0, 100),
    kategori:
      kategori && allowed.categories.includes(kategori) ? (kategori as ContentCategory) : undefined,
    tema: tema && allowed.themes.includes(tema) ? (tema as ContentTheme) : undefined,
    tahun: Number.isInteger(tahun) && tahun >= 2026 && tahun <= 2100 ? tahun : undefined,
    tag: tag && allowed.tags?.includes(tag) ? tag : undefined,
    urut: SORTS.includes(urut) ? urut : "terbaru",
    hal: Number.isInteger(hal) && hal > 0 ? hal : 1,
  };
}

/** State → query string (hanya nilai non-default, agar URL bersih) */
export function serializeExplorerState(s: ExplorerState): string {
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  if (s.kategori) p.set("kategori", s.kategori);
  if (s.tema) p.set("tema", s.tema);
  if (s.tahun) p.set("tahun", String(s.tahun));
  if (s.tag) p.set("tag", s.tag);
  if (s.urut !== "terbaru") p.set("urut", s.urut);
  if (s.hal > 1) p.set("hal", String(s.hal));
  const qs = p.toString();
  return qs ? `?${qs}` : "";
}

/** Daftar tag yang benar-benar dipakai, diurutkan dari yang paling sering lalu alfabet */
export function collectTags(docs: Pick<ExplorerDoc, "tags">[]): string[] {
  const count = new Map<string, number>();
  for (const d of docs) for (const t of d.tags) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "id")).map(([t]) => t);
}

/** Slug tag → label tampilan ("netralitas-asn" → "netralitas asn") */
export const tagLabel = (tag: string) => tag.replace(/-/g, " ");

export function createSearcher(docs: ExplorerDoc[]) {
  return new Fuse(docs, {
    keys: [
      { name: "title", weight: 0.5 },
      { name: "abstract", weight: 0.25 },
      { name: "tags", weight: 0.15 },
      { name: "authors", weight: 0.1 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
}

export function queryDocs(
  docs: ExplorerDoc[],
  s: ExplorerState,
  searcher: Fuse<ExplorerDoc> = createSearcher(docs),
) {
  let result = s.q.trim() ? searcher.search(s.q.trim()).map((r) => r.item) : [...docs];
  result = result.filter(
    (d) =>
      (!s.kategori || d.category === s.kategori) &&
      (!s.tema || d.themes.includes(s.tema)) &&
      (!s.tahun || d.year === s.tahun) &&
      (!s.tag || d.tags.includes(s.tag)),
  );
  // Saat mencari, urutan relevansi dipakai kecuali pengguna memilih urutan lain secara eksplisit
  if (!s.q.trim() || s.urut !== "terbaru") {
    result.sort((a, b) =>
      s.urut === "judul"
        ? a.title.localeCompare(b.title, "id")
        : s.urut === "terlama"
          ? a.publishedAt.localeCompare(b.publishedAt)
          : b.publishedAt.localeCompare(a.publishedAt),
    );
  }
  const total = result.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(s.hal, totalPages);
  return {
    items: result.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total,
    page,
    totalPages,
  };
}
