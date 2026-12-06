"use client";

import { X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import {
  eventFilterOptions,
  filterEvents,
  parseEventFilter,
  serializeEventFilter,
  type EventFilter,
  type ProgramOption,
} from "@/lib/event-query";
import { EVENT_TYPE_LABEL } from "@/lib/labels";
import type { Event } from "@/types";
import { EventList } from "./event-list";

/**
 * Daftar kegiatan dengan filter jenis & program (dokumen 03 §4.3).
 * Status mendatang/arsip sudah dihitung di server saat build; komponen ini hanya menyaring.
 */
export function EventExplorer({
  upcoming,
  past,
  programs,
}: {
  upcoming: Event[];
  past: Event[];
  programs: ProgramOption[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const options = useMemo(
    () => eventFilterOptions([...upcoming, ...past], programs),
    [upcoming, past, programs],
  );
  const filter = useMemo(
    () =>
      parseEventFilter(new URLSearchParams(params.toString()), {
        types: options.types,
        programSlugs: options.programs.map((p) => p.slug),
      }),
    [params, options],
  );
  const shownUpcoming = filterEvents(upcoming, filter, programs);
  const shownPast = filterEvents(past, filter, programs);

  const update = (patch: Partial<EventFilter>) =>
    router.replace(`${pathname}${serializeEventFilter({ ...filter, ...patch })}`, {
      scroll: false,
    });

  const hasFilter = Boolean(filter.jenis || filter.program);
  const selectClass =
    "h-11 rounded-md border border-neutral-200 bg-white px-3 text-sm focus-visible:border-navy";
  const showFilters = options.types.length > 1 || options.programs.length > 1;

  const toolbar = showFilters && (
    <div
      role="group"
      aria-label="Filter kegiatan"
      className="mb-10 flex flex-wrap items-center gap-3"
    >
      {options.types.length > 1 && (
        <label className="flex items-center gap-2 text-sm">
          <span className="text-neutral-500">Jenis</span>
          <select
            className={selectClass}
            value={filter.jenis ?? ""}
            onChange={(e) =>
              update({ jenis: (e.target.value || undefined) as Event["type"] | undefined })
            }
          >
            <option value="">Semua jenis</option>
            {options.types.map((t) => (
              <option key={t} value={t}>
                {EVENT_TYPE_LABEL[t]}
              </option>
            ))}
          </select>
        </label>
      )}
      {options.programs.length > 1 && (
        <label className="flex items-center gap-2 text-sm">
          <span className="text-neutral-500">Program</span>
          <select
            className={selectClass}
            value={filter.program ?? ""}
            onChange={(e) => update({ program: e.target.value || undefined })}
          >
            <option value="">Semua program</option>
            {options.programs.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
          </select>
        </label>
      )}
      {hasFilter && (
        <button
          type="button"
          onClick={() => router.replace(pathname, { scroll: false })}
          className="inline-flex h-11 items-center gap-1 px-2 text-sm font-semibold text-red"
        >
          <X aria-hidden="true" className="size-4" /> Reset filter
        </button>
      )}
      <p aria-live="polite" className="w-full text-sm text-neutral-500">
        {shownUpcoming.length} kegiatan mendatang · {shownPast.length} arsip
      </p>
    </div>
  );

  return (
    <EventList upcoming={shownUpcoming} past={shownPast} toolbar={toolbar} filtered={hasFilter} />
  );
}
