import { describe, expect, it } from "vitest";
import {
  eventFilterOptions,
  filterEvents,
  parseEventFilter,
  serializeEventFilter,
} from "@/lib/event-query";
import type { Event } from "@/types";

/** Data uji — bukan agenda situs */
const programs = [
  { id: "program-a", slug: "integrity-class", title: "Integrity Class & Training" },
  { id: "program-b", slug: "media-lab", title: "Media Lab & Public Forum" },
  { id: "program-c", slug: "kaleidoskop", title: "KALEIDOSKOP" },
];
type E = Pick<Event, "type" | "programId"> & { id: string };
const events: E[] = [
  { id: "1", type: "kelas", programId: "program-a" },
  { id: "2", type: "training", programId: "program-a" },
  { id: "3", type: "campus_tour", programId: "program-b" },
  { id: "4", type: "forum" },
];

describe("filter kegiatan", () => {
  it("menyaring jenis, program, dan kombinasinya", () => {
    expect(filterEvents(events, { jenis: "kelas" }, programs).map((e) => e.id)).toEqual(["1"]);
    expect(filterEvents(events, { program: "integrity-class" }, programs)).toHaveLength(2);
    expect(
      filterEvents(events, { jenis: "campus_tour", program: "integrity-class" }, programs),
    ).toHaveLength(0);
    expect(filterEvents(events, {}, programs)).toHaveLength(4);
  });

  it("opsi filter hanya dari nilai yang dipakai", () => {
    const o = eventFilterOptions(events, programs);
    expect(o.types).toEqual(["kelas", "training", "campus_tour", "forum"]);
    expect(o.programs.map((p) => p.slug)).toEqual(["integrity-class", "media-lab"]);
  });

  it("URL: nilai tidak valid diabaikan & round-trip", () => {
    const allowed = { types: ["kelas"], programSlugs: ["integrity-class"] };
    expect(parseEventFilter(new URLSearchParams("jenis=x&program=y"), allowed)).toEqual({});
    const qs = "?jenis=kelas&program=integrity-class";
    expect(serializeEventFilter(parseEventFilter(new URLSearchParams(qs), allowed))).toBe(qs);
    expect(serializeEventFilter({})).toBe("");
  });
});
