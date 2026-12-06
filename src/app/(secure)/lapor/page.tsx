import type { Metadata } from "next";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Lapor Penyalahgunaan — Panduan & Kanal Resmi",
  description:
    "Panduan melapor dugaan korupsi dengan aman ke kanal resmi negara. ATTACK tidak menerima laporan kasus.",
  path: "/lapor",
});

/**
 * Fase 1: kerangka halaman + pernyataan peran. Konten lengkap (kanal resmi terverifikasi,
 * 5W+1H, keamanan digital, latihan) dibangun di Fase 4 — dokumen 03 §10.
 */
export default function LaporPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 md:py-16">
      <div className="space-y-3">
        <p className="text-eyebrow font-semibold text-red uppercase">Lapor Penyalahgunaan</p>
        <h1 className="text-3xl font-extrabold md:text-4xl">
          Menemukan penyalahgunaan? Laporkan secara aman ke kanal resmi.
        </h1>
      </div>
      <Alert className="border-navy/20 bg-neutral-50">
        <AlertTitle className="font-bold">Peran ATTACK</AlertTitle>
        <AlertDescription className="text-neutral-800">
          ATTACK adalah gerakan edukasi, bukan lembaga penegak hukum atau investigasi kasus. Kami
          tidak menerima laporan. Halaman ini membantu Anda melapor dengan aman ke lembaga yang
          berwenang.
        </AlertDescription>
      </Alert>
      <p className="text-neutral-800">
        Panduan lengkap — kanal resmi, panduan 5W+1H, tips keamanan digital, dan alat latihan
        menyusun laporan — sedang disiapkan.
      </p>
    </div>
  );
}
