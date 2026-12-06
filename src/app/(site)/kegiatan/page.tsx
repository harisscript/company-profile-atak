import type { Metadata } from "next";
import { Suspense } from "react";
import { EventExplorer } from "@/components/features/kegiatan/event-explorer";
import { EventList } from "@/components/features/kegiatan/event-list";
import { PageHeader } from "@/components/shared/page-header";
import { getEvents, getPrograms } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kegiatan",
  description:
    "Agenda dan arsip kegiatan ATTACK: kelas, training, podcast keliling, campus tour, dan diskusi publik.",
  path: "/kegiatan",
});

/**
 * docs/planning/03-sitemap-spesifikasi-halaman.md §4.3 — filter jenis & program (`?jenis=&program=`).
 * Status mendatang/arsip dihitung saat build → perlu rebuild terjadwal harian (CI cron, Fase 4).
 */
export default async function KegiatanPage() {
  const [upcoming, past, programs] = await Promise.all([
    getEvents({ when: "upcoming" }),
    getEvents({ when: "past" }),
    getPrograms(),
  ]);
  const programOptions = programs.map((p) => ({ id: p.id, slug: p.slug, title: p.title }));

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
      {/* Tanpa JS / sebelum hydrate: daftar lengkap tanpa filter (progressive enhancement) */}
      <Suspense fallback={<EventList upcoming={upcoming} past={past} />}>
        <EventExplorer upcoming={upcoming} past={past} programs={programOptions} />
      </Suspense>
    </>
  );
}
