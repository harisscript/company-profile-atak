"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import {
  collectTags,
  createSearcher,
  parseExplorerState,
  queryDocs,
  serializeExplorerState,
  tagLabel,
  type ExplorerDoc,
  type ExplorerState,
} from "@/lib/content-query";
import { CONTENT_CATEGORY_LABEL, CONTENT_THEME_LABEL } from "@/lib/labels";
import { cn } from "@/lib/utils";
import type { ContentCategory, ContentTheme } from "@/types";
import { ContentCard } from "./content-card";

/**
 * Explorer konten: pencarian Fuse.js + filter kategori/tema/tahun/tag + urutan + paginasi.
 * State tersinkron ke URL (router.replace) agar dapat dibagikan — dokumen 03 §5.
 */
export function ContentExplorer({
  docs,
  categories,
  themes,
  emptyTitle,
  emptyDescription,
}: {
  docs: ExplorerDoc[];
  categories: readonly ContentCategory[];
  themes: readonly ContentTheme[];
  emptyTitle: string;
  emptyDescription: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const tags = useMemo(() => collectTags(docs), [docs]);
  const state = useMemo(
    () => parseExplorerState(new URLSearchParams(params.toString()), { categories, themes, tags }),
    [params, categories, themes, tags],
  );
  const searcher = useMemo(() => createSearcher(docs), [docs]);
  const result = useMemo(() => queryDocs(docs, state, searcher), [docs, state, searcher]);
  const years = useMemo(() => [...new Set(docs.map((d) => d.year))].sort((a, b) => b - a), [docs]);

  // Input pencarian lokal + debounce 250ms sebelum menulis ke URL
  const [q, setQ] = useState(state.q);
  // Sinkronkan input bila query di URL berubah dari luar (back/forward, reset) — pola
  // "adjust state during render" (react.dev), bukan setState di dalam effect.
  const [syncedQ, setSyncedQ] = useState(state.q);
  if (state.q !== syncedQ) {
    setSyncedQ(state.q);
    setQ(state.q);
  }

  const update = (patch: Partial<ExplorerState>) => {
    const next = { ...state, ...patch, hal: patch.hal ?? 1 };
    router.replace(`${pathname}${serializeExplorerState(next)}`, { scroll: false });
  };

  useEffect(() => {
    if (q === state.q) return;
    const t = setTimeout(() => update({ q }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- update membaca state terbaru
  }, [q]);

  if (docs.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  const hasFilter = Boolean(state.q || state.kategori || state.tema || state.tahun || state.tag);
  const selectClass =
    "h-11 rounded-md border border-neutral-200 bg-white px-3 text-sm focus-visible:border-navy";

  return (
    <div className="space-y-8">
      <div role="search" className="space-y-4">
        <label className="relative block">
          <span className="sr-only">Cari</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 size-5 text-neutral-500"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari judul, topik, atau penulis…"
            className="h-11 w-full rounded-md border border-neutral-200 bg-white pr-3 pl-10 text-base focus-visible:border-navy"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {[undefined, ...categories].map((c) => {
            const active = state.kategori === c;
            return (
              <button
                key={c ?? "semua"}
                type="button"
                aria-pressed={active}
                onClick={() => update({ kategori: c })}
                className={cn(
                  "h-9 rounded-full border px-4 text-sm font-semibold",
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-neutral-200 bg-white hover:border-red",
                )}
              >
                {c ? CONTENT_CATEGORY_LABEL[c] : "Semua"}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <span className="text-neutral-500">Tema</span>
            <select
              className={selectClass}
              value={state.tema ?? ""}
              onChange={(e) =>
                update({ tema: (e.target.value || undefined) as ContentTheme | undefined })
              }
            >
              <option value="">Semua tema</option>
              {themes.map((t) => (
                <option key={t} value={t}>
                  {CONTENT_THEME_LABEL[t]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-neutral-500">Tahun</span>
            <select
              className={selectClass}
              value={state.tahun ?? ""}
              onChange={(e) =>
                update({ tahun: e.target.value ? Number(e.target.value) : undefined })
              }
            >
              <option value="">Semua</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
          {tags.length > 0 && (
            <label className="flex items-center gap-2 text-sm">
              <span className="text-neutral-500">Tag</span>
              <select
                className={selectClass}
                value={state.tag ?? ""}
                onChange={(e) => update({ tag: e.target.value || undefined })}
              >
                <option value="">Semua tag</option>
                {tags.map((t) => (
                  <option key={t} value={t}>
                    {tagLabel(t)}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="flex items-center gap-2 text-sm">
            <span className="text-neutral-500">Urutkan</span>
            <select
              className={selectClass}
              value={state.urut}
              onChange={(e) => update({ urut: e.target.value as ExplorerState["urut"] })}
            >
              <option value="terbaru">Terbaru</option>
              <option value="terlama">Terlama</option>
              <option value="judul">Judul A–Z</option>
            </select>
          </label>
          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                router.replace(pathname, { scroll: false });
              }}
              className="inline-flex h-11 items-center gap-1 px-2 text-sm font-semibold text-red"
            >
              <X aria-hidden="true" className="size-4" /> Reset filter
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-neutral-500">
        Menampilkan {result.items.length} dari {result.total} konten
        {state.q && ` untuk “${state.q}”`}
        {state.tag && ` bertag “${tagLabel(state.tag)}”`}
      </p>

      {result.items.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {result.items.map((d) => (
            <li key={d.id}>
              <ContentCard doc={d} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="Tidak ada konten yang cocok"
          description="Coba kata kunci lain atau reset filter."
        />
      )}

      {result.totalPages > 1 && (
        <nav aria-label="Halaman" className="flex flex-wrap justify-center gap-2">
          {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-current={n === result.page ? "page" : undefined}
              onClick={() => update({ hal: n })}
              className={cn(
                "size-10 rounded-md border text-sm font-semibold",
                n === result.page
                  ? "border-navy bg-navy text-white"
                  : "border-neutral-200 bg-white hover:border-red",
              )}
            >
              {n}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
