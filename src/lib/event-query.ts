import type { Event } from "@/types";

/**
 * Filter kegiatan berdasarkan jenis & program (dokumen 03 §4.3). Murni — dipakai client & unit test.
 * State di URL (`?jenis=&program=`) agar tautan hasil filter dapat dibagikan.
 * `program` memakai slug program (mis. `kaleidoskop`), bukan id internal.
 */

export type EventFilter = { jenis?: Event["type"]; program?: string };

export type ProgramOption = { id: string; slug: string; title: string };

export function parseEventFilter(
  params: URLSearchParams,
  allowed: { types: readonly string[]; programSlugs: readonly string[] },
): EventFilter {
  const jenis = params.get("jenis") ?? undefined;
  const program = params.get("program") ?? undefined;
  return {
    jenis: jenis && allowed.types.includes(jenis) ? (jenis as Event["type"]) : undefined,
    program: program && allowed.programSlugs.includes(program) ? program : undefined,
  };
}

export function serializeEventFilter(f: EventFilter): string {
  const p = new URLSearchParams();
  if (f.jenis) p.set("jenis", f.jenis);
  if (f.program) p.set("program", f.program);
  const qs = p.toString();
  return qs ? `?${qs}` : "";
}

export function filterEvents<E extends Pick<Event, "type" | "programId">>(
  events: E[],
  f: EventFilter,
  programs: ProgramOption[],
): E[] {
  const programId = f.program ? programs.find((p) => p.slug === f.program)?.id : undefined;
  return events.filter(
    (e) => (!f.jenis || e.type === f.jenis) && (!programId || e.programId === programId),
  );
}

/** Opsi filter hanya dari nilai yang benar-benar dipakai kegiatan (tanpa opsi kosong) */
export function eventFilterOptions(
  events: Pick<Event, "type" | "programId">[],
  programs: ProgramOption[],
) {
  const types = [...new Set(events.map((e) => e.type))];
  const used = new Set(events.map((e) => e.programId).filter(Boolean));
  return { types, programs: programs.filter((p) => used.has(p.id)) };
}
