import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow, Section } from "@/components/shared/section";

export default function NotFound() {
  return (
    <Section tone="navy" className="min-h-[60vh]">
      <div className="max-w-xl space-y-5">
        <Eyebrow>404</Eyebrow>
        <h1 className="text-4xl font-extrabold uppercase">Halaman tidak ditemukan</h1>
        <p className="text-white/80">
          Halaman yang Anda cari belum tersedia atau sudah dipindahkan. Beberapa halaman sedang kami
          siapkan.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="brand" size="cta">
            <Link href="/">Kembali ke Home</Link>
          </Button>
          <Button asChild variant="outline-light" size="cta">
            <Link href="/program">Lihat Program</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
