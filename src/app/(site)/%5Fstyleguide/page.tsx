import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon, ICON_NAMES, IconCircle } from "@/components/brand/icon";
import { KvArrow } from "@/components/brand/kv-arrow";
import { Logo, type LogoLockup, type LogoTone } from "@/components/brand/logo";
import { EventCard } from "@/components/features/kegiatan/event-card";
import { EmptyState } from "@/components/shared/empty-state";
import { AccentRule, Eyebrow, Section } from "@/components/shared/section";
import { SourceNote } from "@/components/shared/source-note";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Event } from "@/types";

/**
 * Styleguide internal (dokumen 04) — HANYA di `next dev`. Di build produksi halaman ini 404,
 * tidak ada di sitemap, dan di-disallow robots.txt. Folder `%5Fstyleguide` = URL `/_styleguide`
 * (awalan `_` biasa menjadikan folder privat di App Router).
 * Semua data di halaman ini adalah CONTOH tampilan, bukan konten situs.
 */
export const metadata: Metadata = {
  title: "Styleguide (internal)",
  robots: { index: false, follow: false },
};

const COLORS = [
  { name: "Navy", token: "navy", hex: "#0A1426", ratio: "55%", className: "bg-navy" },
  { name: "Putih", token: "white", hex: "#FFFFFF", ratio: "20%", className: "bg-white" },
  { name: "Merah", token: "red", hex: "#E3121B", ratio: "15%", className: "bg-red" },
  { name: "Emas", token: "gold", hex: "#F5B400", ratio: "10%", className: "bg-gold" },
];
const SHADES = [
  ["navy-900", "bg-navy-900"],
  ["navy-800", "bg-navy-800"],
  ["navy-700", "bg-navy-700"],
  ["red-700", "bg-red-700"],
  ["gold-600", "bg-gold-600"],
  ["neutral-50", "bg-neutral-50"],
  ["neutral-200", "bg-neutral-200"],
  ["neutral-300", "bg-neutral-300"],
  ["neutral-500", "bg-neutral-500"],
  ["neutral-800", "bg-neutral-800"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["info", "bg-info"],
  ["error", "bg-error"],
] as const;

const SAMPLE_EVENT = {
  id: "event-contoh",
  slug: "contoh",
  title: "Contoh judul kegiatan",
  type: "kelas",
  mode: "offline",
  startAt: "2027-01-15T09:00:00+07:00",
  venue: { name: "Contoh", city: "Kota Contoh", province: "Provinsi" },
} as Event;

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5 border-t border-neutral-200 pt-10" id={id}>
      <h2 className="text-2xl font-extrabold">{title}</h2>
      {children}
    </div>
  );
}

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  const lockups: LogoLockup[] = ["horizontal", "stacked", "symbol"];
  const tones: LogoTone[] = ["on-dark", "on-light"];

  return (
    <>
      <Section tone="navy" className="py-12!">
        <Eyebrow>Internal · hanya mode development</Eyebrow>
        <h1 className="mt-3 text-display font-extrabold uppercase">Styleguide ATTACK</h1>
        <p className="mt-4 max-w-2xl text-neutral-300">
          Token & komponen yang dipakai situs. Data di halaman ini adalah contoh tampilan.
        </p>
      </Section>

      <Section tone="light" className="py-12!" containerClassName="space-y-14">
        <Block id="warna" title="Warna resmi (rasio 55/20/15/10)">
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {COLORS.map((c) => (
              <li key={c.token} className="overflow-hidden rounded-lg border border-neutral-200">
                <div className={`h-24 ${c.className}`} />
                <div className="p-3 text-sm">
                  <p className="font-bold">{c.name}</p>
                  <p className="font-mono text-neutral-500">
                    {c.hex} · {c.token} · {c.ratio}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
            {SHADES.map(([token, cls]) => (
              <li key={token} className="text-xs">
                <div className={`h-12 rounded-md border border-neutral-200 ${cls}`} />
                <p className="mt-1 font-mono">{token}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="tipografi" title="Tipografi (font sementara)">
          <p className="text-display font-extrabold uppercase">Display kapital</p>
          <h1 className="text-4xl font-extrabold">H1 — Integritas bukan jargon</h1>
          <h2 className="text-3xl font-extrabold">H2 — Standar kepemimpinan publik</h2>
          <h3 className="text-xl font-extrabold uppercase">H3 — Judul kartu kapital</h3>
          <p className="max-w-[68ch] text-lg">
            Paragraf isi (Inter). Teks panjang dibatasi ±68 karakter per baris agar nyaman dibaca.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Eyebrow tone="red">Eyebrow merah</Eyebrow>
            <span className="font-mono text-sm">Mono · NIB 1206260077888</span>
          </div>
          <AccentRule />
        </Block>

        <Block id="tombol" title="Tombol">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="brand" size="cta">
              Gabung Aktivitas
            </Button>
            <Button variant="gold" size="cta">
              Emas
            </Button>
            <Button variant="secondary" size="cta">
              Sekunder
            </Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="brand" size="cta" disabled>
              Segera dibuka
            </Button>
          </div>
          <div className="flex flex-wrap gap-3 rounded-lg bg-navy p-6">
            <Button variant="brand" size="cta">
              Di atas navy
            </Button>
            <Button variant="outline-light" size="cta">
              Outline terang
            </Button>
          </div>
        </Block>

        <Block id="label" title="Badge & alert">
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Sekunder</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Peringatan</Badge>
          </div>
          <Alert>
            <AlertTitle>Judul alert</AlertTitle>
            <AlertDescription>Deskripsi singkat untuk informasi penting.</AlertDescription>
          </Alert>
        </Block>

        <Block id="ikon" title="Ikon (nama untuk data)">
          <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-8">
            {ICON_NAMES.map((n) => (
              <li key={n} className="flex flex-col items-center gap-2 text-center text-xs">
                <Icon name={n} className="size-6 text-navy" />
                <span className="font-mono">{n}</span>
              </li>
            ))}
          </ul>
          <div className="flex gap-4 rounded-lg bg-navy p-6">
            <IconCircle name="search-check" />
            <IconCircle name="siren" tone="red" />
          </div>
        </Block>

        <Block id="logo" title="Logo (wordmark ≥ 120px)">
          <div className="grid gap-4 md:grid-cols-2">
            {tones.map((t) => (
              <div
                key={t}
                className={`flex flex-wrap items-end gap-8 rounded-lg p-6 ${t === "on-dark" ? "bg-navy" : "border border-neutral-200 bg-white"}`}
              >
                {lockups.map((l) => (
                  <Logo key={l} lockup={l} tone={t} width={l === "symbol" ? 64 : 160} />
                ))}
              </div>
            ))}
          </div>
          <div className="relative h-64 overflow-hidden rounded-lg bg-navy">
            <KvArrow animate={false} priority className="absolute right-0 bottom-0 h-full w-auto" />
          </div>
        </Block>

        <Block id="komponen" title="Komponen konten">
          <div className="grid gap-4 md:grid-cols-2">
            <EventCard event={SAMPLE_EVENT} />
            <div className="rounded-lg border border-neutral-200 p-4">
              <p className="text-4xl font-extrabold text-red tabular-nums">34/100</p>
              <p className="text-sm">Contoh angka publik — wajib bersumber & bertanggal</p>
              <SourceNote
                source={{ label: "Contoh sumber", asOf: "2026-01-01" }}
                className="mt-2"
              />
            </div>
          </div>
          <EmptyState title="Empty state" description="Pengganti konten yang belum tersedia." />
          <div className="tone-navy rounded-lg bg-navy p-6 text-white">
            <EmptyState
              tone="navy"
              title="Empty state (navy)"
              description="Varian untuk section navy."
            />
          </div>
        </Block>
      </Section>
    </>
  );
}
