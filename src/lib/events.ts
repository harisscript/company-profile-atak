import type { Event } from "@/types";

/**
 * Status waktu kegiatan. Halaman di-render statis, jadi status dihitung saat build →
 * perlu rebuild terjadwal harian agar akurat (dokumen 03 §1).
 */
export function isEventPast(
  e: Pick<Event, "startAt" | "endAt">,
  now: number = Date.now(),
): boolean {
  return new Date(e.endAt ?? e.startAt).getTime() < now;
}
