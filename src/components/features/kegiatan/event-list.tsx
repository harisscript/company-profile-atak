import { EmptyState } from "@/components/shared/empty-state";
import { Section } from "@/components/shared/section";
import type { Event } from "@/types";
import { EventCard } from "./event-card";

/**
 * Dua bagian halaman Kegiatan: "Akan datang" & "Arsip". Dipakai server (fallback tanpa JS)
 * maupun client (EventExplorer) — tanpa hook. `toolbar` dirender di atas bagian pertama.
 */
export function EventList({
  upcoming,
  past,
  toolbar,
  filtered = false,
}: {
  upcoming: Event[];
  past: Event[];
  toolbar?: React.ReactNode;
  filtered?: boolean;
}) {
  const list = (events: Event[]) => (
    <ul className="grid gap-4 md:grid-cols-2">
      {events.map((e) => (
        <li key={e.id}>
          <EventCard event={e} />
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <Section tone="light" aria-labelledby="mendatang">
        {toolbar}
        <h2 id="mendatang" className="mb-6 text-2xl font-extrabold uppercase">
          Akan datang
        </h2>
        {upcoming.length ? (
          list(upcoming)
        ) : filtered ? (
          <EmptyState title="Tidak ada kegiatan mendatang yang cocok dengan filter" />
        ) : (
          <EmptyState
            title="Agenda publik segera diumumkan"
            description="Jadwal Integrity Class, Podcast Mobile ATTACK, campus tour, dan diskusi publik akan tampil di sini."
          />
        )}
      </Section>
      <Section tone="muted" aria-labelledby="arsip">
        <h2 id="arsip" className="mb-6 text-2xl font-extrabold uppercase">
          Arsip
        </h2>
        {past.length ? (
          list(past)
        ) : (
          <EmptyState
            title={
              filtered ? "Tidak ada arsip yang cocok dengan filter" : "Belum ada arsip kegiatan"
            }
          />
        )}
      </Section>
    </>
  );
}
