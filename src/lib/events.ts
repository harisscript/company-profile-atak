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

/** Tanggal hari ini (zona Asia/Jakarta) format YYYY-MM-DD — dievaluasi saat build/render */
export function todayISO(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(now);
}
