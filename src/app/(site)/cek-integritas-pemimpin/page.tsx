import type { Metadata } from "next";
import Link from "next/link";
import { IntegrityChecklist } from "@/components/features/cek-integritas/integrity-checklist";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { getChecklist, getFaq } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  ownOgImage: true,
  title: "Cek Integritas Pemimpin",
  description:
    "KALEIDOSKOP: checklist mandiri untuk membaca rekam jejak, janji, perilaku, dan komitmen pemimpin berdasarkan informasi publik.",
  path: "/cek-integritas-pemimpin",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §7 */
export default async function CekIntegritasPage() {
  const [{ indicators, criteria }, faqs] = await Promise.all([
    getChecklist(),
    getFaq("kaleidoskop"),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="KALEIDOSKOP · Leadership Integrity Checklist"
        title="Cek Integritas Pemimpin"
        description="Populer belum tentu berintegritas. Rekam jejak, janji, perilaku, dan komitmen harus dibaca sejak awal."
        crumbs={[{ label: "Cek Integritas Pemimpin", href: "/cek-integritas-pemimpin" }]}
      />
      <Section tone="light">
        <div className="mx-auto max-w-3xl space-y-8">
          <Alert className="border-navy/20 bg-neutral-50">
            <AlertDescription className="text-neutral-800">
              Alat edukasi berbasis informasi publik. ATTACK tidak menilai, mendukung, atau menolak
              individu, kandidat, maupun partai. Tidak ada kolom nama, dan jawaban Anda tidak
              disimpan atau dikirim ke mana pun.{" "}
              <Link href="/transparansi" className="font-semibold text-red hover:underline">
                Komitmen non-partisan kami
              </Link>
            </AlertDescription>
          </Alert>
          <IntegrityChecklist indicators={indicators} criteria={criteria} />
          {faqs.length > 0 && (
            <div className="space-y-3 pt-4">
              <h2 className="text-xl font-extrabold">Pertanyaan umum</h2>
              {faqs.map((f) => (
                <details key={f.id} className="rounded-lg border border-neutral-200 p-4">
                  <summary className="cursor-pointer font-semibold">{f.question}</summary>
                  <p className="mt-2 text-neutral-800">{f.answer}</p>
                </details>
              ))}
            </div>
          )}
        </div>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </>
  );
}
