import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Icon, IconCircle } from "@/components/brand/icon";
import { PageHeader } from "@/components/shared/page-header";
import { AccentRule, Eyebrow, Section } from "@/components/shared/section";
import { getOrganization } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Tentang ATTACK",
  description:
    "ATTACK adalah wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi — bukan penegak hukum, bukan lembaga investigasi, bukan alat politik.",
  path: "/tentang",
});

const LOGO_ICON: Record<string, string> = {
  huruf_a: "arrow-up-right",
  perisai: "shield",
  garis_diagonal: "siren",
  panah_emas: "star",
};

/** docs/planning/03-sitemap-spesifikasi-halaman.md §3.1 */
export default async function TentangPage() {
  const org = await getOrganization();
  const bc = org.brandCore;

  return (
    <>
      <PageHeader
        eyebrow="Tentang ATTACK"
        title={bc.strategicPremise}
        description={bc.positioningStatement}
        crumbs={[{ label: "Tentang", href: "/tentang" }]}
      />

      {/* Pernyataan identitas */}
      <Section tone="light">
        <figure className="mx-auto max-w-4xl text-center">
          <blockquote className="font-heading text-2xl leading-snug font-extrabold md:text-4xl">
            “{bc.identityStatement}”
          </blockquote>
          <figcaption className="mt-6 text-sm text-neutral-500">
            Pernyataan identitas utama
          </figcaption>
        </figure>
      </Section>

      {/* 3 peran + batas diferensiasi */}
      <Section tone="muted" aria-labelledby="posisi">
        <div className="mb-10 max-w-3xl space-y-3">
          <Eyebrow tone="red">Posisi strategis</Eyebrow>
          <h2 id="posisi" className="text-3xl font-extrabold md:text-4xl">
            Platform edukasi dan komunikasi publik
          </h2>
          <p className="text-neutral-800">{bc.mainStrategy}</p>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {org.strategicRoles.map((r) => (
            <li
              key={r.key}
              className="flex gap-4 rounded-lg border border-neutral-200 bg-white p-6"
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full font-bold",
                  r.number === 2 ? "bg-red text-white" : "bg-gold text-navy",
                )}
              >
                {r.number}
              </span>
              <div>
                <h3 className="font-extrabold uppercase">{r.title}</h3>
                <p className="mt-1 text-sm text-neutral-800">{r.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid items-center gap-3 md:grid-cols-[auto_1fr_1fr_1fr]">
          <p className="text-eyebrow font-semibold text-red uppercase md:pr-4">
            Batas diferensiasi
          </p>
          {org.differentiationBoundaries.map((b, i) => (
            <p
              key={b}
              className={cn(
                "rounded-md px-4 py-3 text-center text-sm font-semibold",
                i === 0 && "bg-navy text-white",
                i === 1 && "bg-red text-white",
                i === 2 && "bg-gold text-navy",
              )}
            >
              {b}
            </p>
          ))}
        </div>
      </Section>

      {/* Purpose · Vision · Mission · Promise */}
      <Section tone="navy" aria-labelledby="dna">
        <div className="mb-10 space-y-3">
          <Eyebrow>Brand DNA</Eyebrow>
          <h2 id="dna" className="text-3xl font-extrabold md:text-4xl">
            Arah, nilai, dan komitmen kami
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { label: "Purpose", body: bc.purpose, icon: "star" },
            { label: "Vision", body: bc.vision, icon: "search" },
          ].map((x) => (
            <div key={x.label} className="rounded-lg border border-white/10 bg-navy-800 p-6">
              <div className="flex items-center gap-3">
                <IconCircle name={x.icon} tone="red" className="size-10" />
                <h3 className="text-lg font-extrabold uppercase">{x.label}</h3>
              </div>
              <p className="mt-4 text-white/85">{x.body}</p>
            </div>
          ))}
          <div className="rounded-lg border border-white/10 bg-navy-800 p-6">
            <div className="flex items-center gap-3">
              <IconCircle name="megaphone" tone="red" className="size-10" />
              <h3 className="text-lg font-extrabold uppercase">Mission</h3>
            </div>
            <ul className="mt-4 space-y-2">
              {bc.missions.map((m) => (
                <li key={m} className="flex gap-2 text-white/85">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-red bg-red p-6 text-white">
            <h3 className="text-lg font-extrabold uppercase">Brand Promise</h3>
            <p className="mt-4">{bc.brandPromise}</p>
          </div>
        </div>
      </Section>

      {/* Nilai inti */}
      <Section tone="light" aria-labelledby="nilai">
        <div className="mb-10 space-y-3">
          <Eyebrow tone="red">Nilai inti</Eyebrow>
          <h2 id="nilai" className="text-3xl font-extrabold md:text-4xl">
            Enam nilai yang kami pegang
          </h2>
          <p className="text-neutral-800">Kepribadian: {org.personality.join(" · ")}.</p>
        </div>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {org.values.map((v, i) => (
            <li
              key={v.title}
              className="flex flex-col items-center gap-3 rounded-lg border border-neutral-200 p-5 text-center"
            >
              <Icon name={v.icon} className={cn("size-8", i % 2 ? "text-gold-600" : "text-red")} />
              <span className="font-semibold">{v.title}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Wisdom · Science · Spirit */}
      <Section tone="muted" aria-labelledby="pendekatan">
        <div className="mb-10 max-w-3xl space-y-3">
          <Eyebrow tone="red">Diferensiasi</Eyebrow>
          <h2 id="pendekatan" className="text-3xl font-extrabold md:text-4xl">
            Wisdom · Science · Spirit
          </h2>
          <p className="text-neutral-800">{bc.differentiation}</p>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {org.approach.map((a, i) => (
            <li
              key={a.key}
              className={cn(
                "rounded-lg border p-6",
                i === 1
                  ? "tone-navy border-navy bg-navy text-white"
                  : "border-neutral-200 bg-white",
              )}
            >
              <Icon name={a.icon} className={cn("size-7", i === 1 ? "text-gold" : "text-red")} />
              <h3 className="mt-4 text-xl font-extrabold uppercase">{a.title}</h3>
              <p className="text-sm font-semibold opacity-70">{a.subtitle}</p>
              <p className="mt-3 text-sm">{a.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Komitmen non-partisan */}
      <Section tone="light" aria-labelledby="non-partisan">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <Eyebrow tone="red">Komitmen non-partisan</Eyebrow>
            <h2 id="non-partisan" className="text-3xl font-extrabold md:text-4xl">
              Batasan reputasi kami
            </h2>
            <AccentRule />
            <p className="text-neutral-800">{org.ruleOfEngagement}</p>
            <div className="rounded-lg bg-neutral-50 p-5">
              <p className="mb-3 text-sm font-semibold">Kami tidak akan:</p>
              <ul className="space-y-2 text-sm text-neutral-800">
                {org.communicationBoundaries.map((b) => (
                  <li key={b} className="flex gap-2">
                    <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red" />
                    {b.replace(/^Tidak /, "")}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {org.guardrails.map((g, i) => (
              <li
                key={g.title}
                className={cn(
                  "rounded-lg border border-l-4 border-neutral-200 bg-white p-5",
                  i % 2 ? "border-l-gold" : "border-l-red",
                )}
              >
                <h3 className="font-bold">{g.title}</h3>
                <p className="mt-1 text-sm text-neutral-800">{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Makna logo */}
      <Section tone="navy" aria-labelledby="logo">
        <div className="mb-10 space-y-3">
          <Eyebrow>Makna & filosofi logo</Eyebrow>
          <h2 id="logo" className="text-3xl font-extrabold md:text-4xl">
            Melawan budaya korupsi, apatisme, dan permisivitas —{" "}
            <span className="text-red">bukan menyerang individu.</span>
          </h2>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {org.logoMeaning.map((m) => (
            <li key={m.element} className="rounded-lg border border-white/10 bg-navy-800 p-6">
              <IconCircle name={LOGO_ICON[m.element] ?? "shield"} />
              <h3 className="mt-4 font-extrabold uppercase">{m.title}</h3>
              <p className="mt-2 text-sm text-neutral-300">{m.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Perjalanan + navigasi */}
      <Section tone="light" aria-labelledby="perjalanan">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="red">Perjalanan</Eyebrow>
            <h2 id="perjalanan" className="mt-3 text-3xl font-extrabold">
              Lembaga baru, standar yang jelas
            </h2>
            <ol className="mt-6 space-y-6 border-l-2 border-neutral-200 pl-6">
              {org.history.map((h) => (
                <li key={h.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-red ring-4 ring-white"
                  />
                  <p className="text-sm font-semibold text-red">
                    {h.displayYearOnly ? h.date.slice(0, 4) : formatDate(h.date)}
                  </p>
                  <p className="font-bold">{h.title}</p>
                  <p className="text-sm text-neutral-800">{h.description}</p>
                </li>
              ))}
            </ol>
          </div>
          <nav aria-label="Lanjutan Tentang" className="grid content-start gap-3">
            {[
              { href: "/tentang/manifesto", label: "Manifesto", desc: "Mengapa ATTACK ada." },
              {
                href: "/tentang/struktur",
                label: "Struktur Organisasi",
                desc: "Pengurus & advisory board.",
              },
              { href: "/tentang/legalitas", label: "Legalitas", desc: "Dokumen badan hukum." },
              {
                href: "/transparansi",
                label: "Transparansi",
                desc: "Bukti tata kelola & kebijakan.",
              },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group flex items-center justify-between rounded-lg border border-neutral-200 p-5 hover:border-red"
              >
                <span>
                  <span className="block font-bold uppercase">{l.label}</span>
                  <span className="text-sm text-neutral-500">{l.desc}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 text-red transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </nav>
        </div>
      </Section>
    </>
  );
}
