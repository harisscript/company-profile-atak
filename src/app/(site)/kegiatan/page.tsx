import type { Metadata } from "next";
import { EventCard } from "@/components/features/kegiatan/event-card";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { getEvents } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kegiatan",
  description:
    "Agenda dan arsip kegiatan ATTACK: kelas, training, podcast keliling, campus tour, dan diskusi publik.",
  path: "/kegiatan",
});

/**
 * docs/planning/03-sitemap-spesifikasi-halaman.md §4.3.
 * Status mendatang/arsip dihitung saat build → perlu rebuild terjadwal harian (CI cron, Fase 4).
 */
export default async function KegiatanPage() {
  const [upcoming, past] = await Promise.all([
    getEvents({ when: "upcoming" }),
    getEvents({ when: "past" }),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Program & kegiatan"
        title="Kegiatan"
        description="Bukti program nyata: agenda yang akan datang dan dokumentasi kegiatan yang sudah berlangsung."
        crumbs={[
          { label: "Program", href: "/program" },
          { label: "Kegiatan", href: "/kegiatan" },
        ]}
      />
      <Section tone="light" aria-labelledby="mendatang">
        <h2 id="mendatang" className="mb-6 text-2xl font-extrabold uppercase">
          Akan datang
        </h2>
        {upcoming.length ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {upcoming.map((e) => (
              <li key={e.id}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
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
          <ul className="grid gap-4 md:grid-cols-2">
            {past.map((e) => (
              <li key={e.id}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="Belum ada arsip kegiatan" />
        )}
      </Section>
    </>
  );
}
