import type { Metadata } from "next";
import { PersonCard } from "@/components/features/organisasi/person-card";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { getBoard } from "@/lib/content";
import { BOARD_LABEL, BOARD_ORDER } from "@/lib/labels";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Struktur Organisasi",
  description:
    "Struktur tata kelola ATTACK: Dewan Pembina, Dewan Pengawas, Pengurus Harian, dan Advisory Board.",
  path: "/tentang/struktur",
});

const BOARD_DESC: Record<(typeof BOARD_ORDER)[number], string> = {
  pembina: "Menetapkan arah, nilai, dan keputusan strategis lembaga.",
  pengawas: "Mengawasi pelaksanaan tata kelola dan akuntabilitas.",
  pengurus_harian: "Menjalankan program dan operasional sehari-hari.",
  advisory_board: "Memberi masukan keahlian dan menjaga kredibilitas setiap aktivitas.",
};

/** docs/planning/03-sitemap-spesifikasi-halaman.md §3.3 */
export default async function StrukturPage() {
  const boards = await Promise.all(BOARD_ORDER.map(async (b) => [b, await getBoard(b)] as const));

  return (
    <>
      <PageHeader
        eyebrow="Tata kelola"
        title="Struktur Organisasi"
        description="Pembagian peran yang jelas antara pembina, pengawas, dan pelaksana adalah bagian dari bukti tata kelola."
        crumbs={[
          { label: "Tentang", href: "/tentang" },
          { label: "Struktur", href: "/tentang/struktur" },
        ]}
      />
      {boards.map(([board, members], i) => (
        <Section key={board} tone={i % 2 ? "muted" : "light"} aria-labelledby={`board-${board}`}>
          <div className="mb-8 max-w-2xl">
            <h2 id={`board-${board}`} className="text-2xl font-extrabold uppercase md:text-3xl">
              {BOARD_LABEL[board]}
            </h2>
            <p className="mt-2 text-neutral-800">{BOARD_DESC[board]}</p>
          </div>
          {members.length ? (
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {members.map((v) => (
                <li key={v.membership.id}>
                  <PersonCard view={v} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="Susunan sedang difinalisasi"
              description="Nama, jabatan, dan periode akan ditampilkan setelah persetujuan publikasi data pribadi diterima."
            />
          )}
        </Section>
      ))}
    </>
  );
}
