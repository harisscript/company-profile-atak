import type { Metadata } from "next";
import Link from "next/link";
import { SecurityTips } from "@/components/features/lapor/lapor-sections";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Keamanan Digital untuk Pelapor",
  description:
    "Tips melindungi identitas sebelum dan sesudah melaporkan dugaan korupsi: perangkat, jaringan, metadata dokumen, dan setelah melapor.",
  path: "/lapor/keamanan-digital",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §10.2 */
export default function KeamananDigitalPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 md:py-16">
      <div className="space-y-3">
        <Link
          href="/lapor"
          prefetch={false}
          className="text-sm font-semibold text-red hover:underline"
        >
          ← Lapor Penyalahgunaan
        </Link>
        <h1 className="text-3xl font-extrabold md:text-4xl">Keamanan digital untuk pelapor</h1>
        <p className="text-lg text-neutral-800">
          Anda yang memegang kendali atas informasi yang Anda bagikan. Langkah sederhana berikut
          membantu menjaga identitas Anda.
        </p>
      </div>
      <SecurityTips />
    </div>
  );
}
