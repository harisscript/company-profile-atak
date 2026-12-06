"use client";

import { Button } from "@/components/ui/button";
import { Eyebrow, Section } from "@/components/shared/section";

/** Pesan generik tanpa stack trace/digest, tanpa mengirim data ke pihak ketiga (dokumen 03 §13) */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Section tone="navy" className="min-h-[60vh]">
      <div className="max-w-xl space-y-5">
        <Eyebrow tone="red">Terjadi kesalahan</Eyebrow>
        <h1 className="text-3xl font-extrabold uppercase">Halaman gagal dimuat</h1>
        <p className="text-white/80">Silakan coba lagi beberapa saat lagi.</p>
        <Button variant="brand" size="cta" onClick={reset}>
          Coba lagi
        </Button>
      </div>
    </Section>
  );
}
