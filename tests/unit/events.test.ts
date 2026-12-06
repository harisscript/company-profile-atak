import { describe, expect, it } from "vitest";
import { isEventPast } from "@/lib/events";

describe("isEventPast", () => {
  const now = new Date("2026-12-06T12:00:00+07:00").getTime();

  it("memakai endAt bila ada", () => {
    expect(
      isEventPast(
        { startAt: "2026-12-05T09:00:00+07:00", endAt: "2026-12-07T17:00:00+07:00" },
        now,
      ),
    ).toBe(false);
  });

  it("memakai startAt bila endAt kosong", () => {
    expect(isEventPast({ startAt: "2026-12-05T09:00:00+07:00" }, now)).toBe(true);
    expect(isEventPast({ startAt: "2026-12-10T09:00:00+07:00" }, now)).toBe(false);
  });
});
