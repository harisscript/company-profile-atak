import Link from "next/link";
import { CheckCircle2, Download } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { AccentRule, Eyebrow, Section } from "@/components/shared/section";
import { downloadAttrs } from "@/lib/analytics";
import { formatFileSize } from "@/lib/format";
import { asset } from "@/lib/site";
import type { Donation } from "@/types";

export const DONATION_ANCHOR = "donasi";

/**
 * Donasi sukarela via QRIS statis (/gabung#donasi). Sengaja hanya gambar + teks:
 * tanpa payment gateway, form, maupun pencatatan data donatur. Pengunjung diminta
 * mencocokkan nama merchant & NMID di aplikasinya sebelum membayar (cegah QRIS palsu).
 */
export function DonationSection({ donation: d }: { donation: Donation }) {
  const active = d.status === "active" && d.qris && d.download;

  return (
    <Section tone="muted" id={DONATION_ANCHOR} className="scroll-mt-20">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,26rem)]">
        <div className="max-w-2xl">
          <Eyebrow tone="red">Donasi sukarela</Eyebrow>
          <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Dukung kegiatan ATTACK</h2>
          <AccentRule className="mt-4" />
          <p className="mt-5 text-neutral-800">{d.purpose}</p>

          {active ? (
            <>
              <h3 className="mt-8 font-bold">Cara berdonasi</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-neutral-800">
                <li>
                  Buka aplikasi bank atau dompet digital berlogo QRIS, lalu pindai kode di halaman
                  ini. Jika membuka dari ponsel, unduh gambar QRIS lalu pilih &ldquo;unggah dari
                  galeri&rdquo; di aplikasi Anda.
                </li>
                <li>
                  Pastikan nama penerima <strong>{d.merchantName}</strong> dan NMID{" "}
                  <strong className="font-mono">{d.nmid}</strong> muncul di aplikasi.{" "}
                  <strong>Jangan lanjutkan bila berbeda.</strong>
                </li>
                <li>Isi nominal sesuai kemampuan Anda, lalu selesaikan pembayaran.</li>
              </ol>
            </>
          ) : null}

          <h3 className="mt-8 font-bold">Prinsip donasi</h3>
          <ul className="mt-3 space-y-3 text-neutral-800">
            {[
              "Sepenuhnya sukarela — tanpa nominal minimum, imbalan, atau keistimewaan apa pun.",
              "Donasi tidak memengaruhi sikap, program, maupun pernyataan publik ATTACK, sesuai prinsip independensi pendanaan dan non-partisan.",
              "ATTACK tidak pernah meminta donasi lewat pesan pribadi, telepon, atau rekening perorangan.",
              "Situs ini tidak mencatat data donatur.",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red" />
                <span>{t}</span>
              </li>
            ))}
            <li className="flex gap-3">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red" />
              <span>
                Penerimaan dan penggunaan dana dilaporkan dalam laporan keuangan di halaman{" "}
                <Link href="/transparansi" className="font-semibold text-red-700 underline">
                  Transparansi
                </Link>
                .
              </span>
            </li>
          </ul>
        </div>

        {active && d.qris && d.download ? (
          <figure className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element -- QRIS resmi, tanpa transformasi */}
            <img
              src={asset(d.qris.src)}
              alt={d.qris.alt}
              width={d.qris.width}
              height={d.qris.height}
              loading="lazy"
              className="h-auto w-full"
            />
            <figcaption className="mt-4 space-y-1 text-sm">
              <p className="font-bold">{d.merchantName}</p>
              <p className="text-neutral-800">
                NMID <span className="font-mono">{d.nmid}</span> · {d.issuer}
              </p>
            </figcaption>
            <a
              href={asset(d.download.url)}
              download={d.download.fileName}
              {...downloadAttrs(d.download.url, "qris")}
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-800"
            >
              <Download aria-hidden="true" className="size-4" />
              Unduh QRIS · PNG {formatFileSize(d.download.sizeBytes)}
            </a>
          </figure>
        ) : (
          <EmptyState
            title="Kanal donasi resmi sedang disiapkan"
            description="QRIS resmi ATTACK akan diumumkan di halaman ini. Abaikan permintaan donasi atas nama ATTACK dari kanal lain."
          />
        )}
      </div>
    </Section>
  );
}
