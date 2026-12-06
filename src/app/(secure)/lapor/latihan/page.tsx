import type { Metadata } from "next";
import Link from "next/link";
import { ReportDraftBuilder } from "@/components/features/lapor/report-draft-builder";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Latihan Menyusun Laporan",
  description: "Alat latihan menyusun draf laporan 5W+1H. Diproses hanya di perangkat Anda.",
  path: "/lapor/latihan",
  noIndex: true,
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §10.3 */
export default function LatihanPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 md:py-16">
      <div className="space-y-3">
        <Link
          href="/lapor"
          prefetch={false}
          className="text-sm font-semibold text-red hover:underline"
        >
          ← Lapor Penyalahgunaan
        </Link>
        <h1 className="text-3xl font-extrabold md:text-4xl">Latihan menyusun laporan</h1>
      </div>
      <div
        id="latihan-info"
        role="note"
        className="rounded-lg border border-warning/40 bg-warning/5 p-4 text-neutral-800"
      >
        <p className="font-bold">Alat latihan</p>
        <p>
          Semua isian diproses <strong>hanya di perangkat Anda</strong> — tidak dikirim dan tidak
          disimpan oleh ATTACK. Isian hilang saat halaman ditutup. Setelah selesai, salin teksnya
          dan kirimkan sendiri melalui{" "}
          <Link
            href="/lapor#kanal"
            prefetch={false}
            className="font-semibold text-red-700 underline"
          >
            kanal resmi
          </Link>
          . Jangan menuliskan identitas Anda bila ingin tetap anonim.
        </p>
      </div>
      <ReportDraftBuilder />
    </div>
  );
}
