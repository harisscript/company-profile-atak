import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DecisionTree,
  FiveWOneHGuide,
  OfficialChannelCard,
} from "@/components/features/lapor/lapor-sections";
import { JsonLd } from "@/components/shared/json-ld";
import { getFaq, getOfficialChannels } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { IS_PAGES_PREVIEW } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Lapor Penyalahgunaan — Panduan & Kanal Resmi",
  description:
    "Panduan melapor dugaan korupsi dengan aman ke kanal resmi: KPK, LAPOR! SP4N, Ombudsman RI, dan LPSK. ATTACK tidak menerima laporan kasus.",
  path: "/lapor",
});

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-extrabold">
      {children}
    </h2>
  );
}

/** docs/planning/03-sitemap-spesifikasi-halaman.md §10.1 — ADR-004 (panduan & rujukan) */
export default async function LaporPage() {
  const nonce = IS_PAGES_PREVIEW ? undefined : ((await headers()).get("x-nonce") ?? undefined);
  const [channels, faqs] = await Promise.all([getOfficialChannels(), getFaq("lapor")]);

  return (
    <div className="mx-auto max-w-4xl space-y-14 px-4 py-12 sm:px-6 md:py-16">
      <div className="space-y-4">
        <p className="text-eyebrow font-semibold text-red uppercase">Lapor Penyalahgunaan</p>
        <h1 className="text-3xl font-extrabold md:text-4xl">
          Menemukan penyalahgunaan? Laporkan secara aman ke kanal resmi.
        </h1>
        <div role="note" className="rounded-lg border border-navy/20 bg-neutral-50 p-4">
          <p className="font-bold">Peran ATTACK</p>
          <p className="text-neutral-800">
            ATTACK adalah wadah aktivitas edukasi, bukan lembaga penegak hukum atau investigasi kasus. Kami{" "}
            <strong>tidak menerima laporan</strong>. Halaman ini membantu Anda melapor dengan aman
            ke lembaga yang berwenang.
          </p>
        </div>
      </div>

      <section aria-labelledby="kanal" className="space-y-5">
        <H2 id="kanal">Kanal resmi</H2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map((c) => (
            <li key={c.id}>
              <OfficialChannelCard channel={c} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ke-mana" className="space-y-5">
        <H2 id="ke-mana">Ke mana saya melapor?</H2>
        <DecisionTree />
      </section>

      <section aria-labelledby="5w1h" className="space-y-5">
        <H2 id="5w1h">Panduan 5W+1H</H2>
        <p className="text-neutral-800">
          Laporan yang lengkap menjawab enam pertanyaan berikut. Buka setiap bagian untuk melihat
          contoh yang baik.
        </p>
        <FiveWOneHGuide />
      </section>

      <section aria-labelledby="etika" className="space-y-4">
        <H2 id="etika">Etika melapor</H2>
        <ul className="list-disc space-y-2 pl-5 text-neutral-800">
          <li>Laporkan fakta yang Anda ketahui, bukan opini atau dugaan tanpa dasar.</li>
          <li>Jangan memperoleh bukti dengan cara yang melanggar hukum.</li>
          <li>
            Hindari menyebarkan tuduhan di media sosial — sampaikan langsung ke lembaga berwenang.
          </li>
        </ul>
      </section>

      <section aria-labelledby="hak" className="space-y-4">
        <H2 id="hak">Perlindungan pelapor</H2>
        <p className="text-neutral-800">
          Undang-undang mengatur perlindungan bagi saksi, korban, dan pelapor. Bila Anda menghadapi
          ancaman karena keterangan Anda, ajukan permohonan perlindungan kepada LPSK.
        </p>
        <p className="text-xs text-neutral-500">
          Ringkasan ini bersifat umum dan bukan nasihat hukum.
        </p>
      </section>

      <nav aria-label="Langkah berikutnya" className="grid gap-4 sm:grid-cols-2">
        {[
          {
            href: "/lapor/keamanan-digital",
            title: "Keamanan digital",
            desc: "Lindungi identitas Anda sebelum dan sesudah melapor.",
          },
          {
            href: "/lapor/latihan",
            title: "Latihan menyusun laporan",
            desc: "Susun draf 5W+1H — diproses hanya di perangkat Anda.",
          },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            prefetch={false}
            className="group flex items-center justify-between gap-4 rounded-lg bg-navy p-5 text-white"
          >
            <span>
              <span className="block font-extrabold uppercase">{l.title}</span>
              <span className="text-sm text-neutral-300">{l.desc}</span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="size-5 text-gold transition-transform group-hover:translate-x-1"
            />
          </Link>
        ))}
      </nav>

      {faqs.length > 0 && (
        <section aria-labelledby="faq" className="space-y-4">
          <H2 id="faq">Pertanyaan umum</H2>
          {faqs.map((f) => (
            <details key={f.id} className="rounded-lg border border-neutral-200 p-4">
              <summary className="cursor-pointer font-semibold">{f.question}</summary>
              <p className="mt-2 text-neutral-800">{f.answer}</p>
            </details>
          ))}
        </section>
      )}

      <JsonLd
        nonce={nonce}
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
    </div>
  );
}
