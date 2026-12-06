import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon, IconCircle } from "@/components/brand/icon";
import { AccentRule, Eyebrow, Section } from "@/components/shared/section";
import { SourceNote } from "@/components/shared/source-note";
import { cn } from "@/lib/utils";
import { ContentCard } from "@/components/features/konten/content-card";
import { EventCard } from "@/components/features/kegiatan/event-card";
import type { ExplorerDoc } from "@/lib/content-query";
import type {
  Campaign,
  ContextStat,
  Event,
  FeatureCard,
  Organization,
  ParticipationStat,
  Partner,
  Program,
} from "@/types";
import { asset } from "@/lib/site";

/** 8 kartu fitur (mockup) — langsung di bawah hero, latar navy */
export function FeatureCardGrid({ cards }: { cards: FeatureCard[] }) {
  return (
    <Section tone="navy" className="-mt-px py-0! pb-16! md:pb-24!" aria-label="Jelajahi ATTACK">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.id}>
            <Link
              href={c.href}
              className="group flex h-full flex-col gap-4 rounded-lg border border-white/10 bg-navy-800 p-5 transition-colors hover:border-gold/70"
            >
              <IconCircle name={c.icon} tone={c.id === "fc-lapor" ? "red" : "gold"} />
              <h2 className="text-base font-extrabold uppercase">{c.title}</h2>
              <p className="flex-1 text-sm text-neutral-300">{c.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-gold">
                Selengkapnya
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Band core message (pengganti bar statistik selama belum ada data riil) */
export function CoreMessageBand({ message }: { message: string }) {
  return (
    <section className="border-y border-white/10 bg-navy-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 lg:px-8">
        <p className="font-heading text-xl font-extrabold tracking-wide uppercase md:text-3xl">
          {message}
        </p>
      </div>
    </section>
  );
}

/**
 * Bar statistik dampak (dokumen 03 §2 #3) — HANYA angka riil, masing-masing bersumber & bertanggal.
 * Tidak dirender bila belum ada data (Home lalu hanya menampilkan CoreMessageBand).
 * Angka mockup (100K+, 250+, 1.200+, 34) tidak boleh dipakai.
 */
export function ImpactStatsBar({ stats }: { stats: ParticipationStat[] }) {
  if (stats.length === 0) return null;
  return (
    <section aria-label="Capaian ATTACK" className="tone-navy bg-navy-900 text-white">
      <dl
        className={cn(
          "mx-auto grid max-w-6xl gap-px px-4 py-10 sm:px-6 lg:px-8",
          stats.length >= 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-3",
        )}
      >
        {stats.slice(0, 4).map((s) => (
          <div key={s.id} className="flex flex-col-reverse gap-1 p-4 text-center">
            <dt className="text-sm text-neutral-300">
              {s.label}
              <SourceNote source={s.source} className="mt-1" />
            </dt>
            <dd className="font-heading text-4xl font-extrabold text-gold tabular-nums md:text-5xl">
              {s.value.toLocaleString("id-ID")}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Mengapa sekarang — brand challenge + data konteks bersumber */
export function WhyNow({ org, stats }: { org: Organization; stats: ContextStat[] }) {
  const ch = org.brandChallenge;
  return (
    <Section tone="muted" aria-labelledby="why-now">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <Eyebrow tone="red">Mengapa ATTACK hadir sekarang</Eyebrow>
          <h2 id="why-now" className="text-3xl font-extrabold md:text-4xl">
            {ch.publicProblem}
          </h2>
          <AccentRule />
          <ul className="space-y-2 text-neutral-800">
            {ch.problemPoints.map((p) => (
              <li key={p} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-red" />
                {p}
              </li>
            ))}
          </ul>
          {stats.length > 0 && (
            <div className="flex flex-wrap gap-8 pt-4">
              {stats.map((s) => (
                <div key={s.id}>
                  <p className="text-4xl font-extrabold text-red">{s.value}</p>
                  <p className="text-sm text-neutral-800">{s.label}</p>
                </div>
              ))}
              <SourceNote source={stats[0]!.source} className="w-full text-neutral-800" />
            </div>
          )}
        </div>
        <div className="tone-navy rounded-lg bg-navy p-6 text-white md:p-8">
          <Eyebrow>ATTACK Frame</Eyebrow>
          <p className="mt-3 text-xl font-bold md:text-2xl">{ch.issueTranslation}</p>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2">
            {ch.impacts.map((impact, i) => (
              <li key={impact.title} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-navy">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{impact.title}</p>
                  <p className="text-sm text-neutral-300">{impact.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/** 3 program pembuktian — navy · merah (highlight) · navy, seperti slide Strategy */
export function ProofPrograms({ programs }: { programs: Program[] }) {
  return (
    <Section tone="navy" aria-labelledby="program-pembuktian">
      <div className="mb-10 max-w-2xl space-y-3">
        <Eyebrow>Program pembuktian</Eyebrow>
        <h2 id="program-pembuktian" className="text-3xl font-extrabold md:text-4xl">
          Terlihat bekerja, bukan hanya berbicara.
        </h2>
      </div>
      <ul className="grid gap-5 lg:grid-cols-3">
        {programs.map((p) => (
          <li key={p.id}>
            <Link
              href={`/program/${p.slug}`}
              className={cn(
                "flex h-full flex-col gap-4 rounded-lg border p-6 transition-transform hover:-translate-y-0.5",
                p.highlight ? "border-red bg-red text-white" : "border-white/10 bg-navy-800",
              )}
            >
              <span className={cn("text-sm font-bold", p.highlight ? "text-white" : "text-gold")}>
                {p.number}
              </span>
              <h3 className="text-2xl font-extrabold">{p.title}</h3>
              {p.subtitle && <p className="-mt-2 font-semibold">{p.subtitle}</p>}
              <p className={cn("flex-1 text-sm", p.highlight ? "text-white" : "text-neutral-300")}>
                {p.tagline}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold">
                Lihat program <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Diferensiasi: Wisdom · Science · Spiritual (putih–navy–putih seperti deck) */
export function Approach({ org }: { org: Organization }) {
  return (
    <Section tone="muted" aria-labelledby="pendekatan">
      <div className="mb-10 max-w-3xl space-y-3">
        <Eyebrow tone="red">Diferensiasi</Eyebrow>
        <h2 id="pendekatan" className="text-3xl font-extrabold md:text-4xl">
          Standar integritas berbasis 3 pilar
        </h2>
        <p className="text-neutral-800">{org.brandCore.differentiation}</p>
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {org.approach.map((a, i) => {
          const dark = i === 1;
          return (
            <li
              key={a.key}
              className={cn(
                "rounded-lg border p-6",
                dark ? "tone-navy border-navy bg-navy text-white" : "border-neutral-200 bg-white",
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn("text-2xl font-extrabold", dark ? "text-gold" : "text-red")}>
                  {i + 1}
                </span>
                <Icon name={a.icon} className={cn("size-6", dark ? "text-gold" : "text-red")} />
              </div>
              <h3 className="mt-4 text-xl font-extrabold uppercase">{a.title}</h3>
              <p
                className={cn(
                  "text-sm font-semibold",
                  dark ? "text-neutral-300" : "text-neutral-500",
                )}
              >
                {a.subtitle}
              </p>
              <p className={cn("mt-3 text-sm", dark ? "text-white/85" : "text-neutral-800")}>
                {a.description}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

/** Konten terbaru (artikel + data & insight) — tidak dirender bila kosong */
export function LatestContent({ docs }: { docs: ExplorerDoc[] }) {
  if (docs.length === 0) return null;
  return (
    <Section tone="light" aria-labelledby="terbaru">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <Eyebrow tone="red">Artikel & insight</Eyebrow>
          <h2 id="terbaru" className="text-3xl font-extrabold md:text-4xl">
            Terbaru dari ATTACK
          </h2>
        </div>
        <Link href="/artikel" className="inline-flex items-center gap-1 font-semibold text-red">
          Semua artikel <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {docs.slice(0, 3).map((d) => (
          <li key={d.id}>
            <ContentCard doc={d} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Kampanye aktif — tidak dirender bila tidak ada */
export function ActiveCampaign({ campaign }: { campaign?: Campaign }) {
  if (!campaign) return null;
  return (
    <Section tone="navy" aria-labelledby="kampanye-aktif">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <Eyebrow>Kampanye aktif</Eyebrow>
          <h2 id="kampanye-aktif" className="text-3xl font-extrabold uppercase md:text-4xl">
            {campaign.headline}
          </h2>
          <p className="text-neutral-300">{campaign.summary}</p>
          <Link
            href={`/kampanye/${campaign.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-gold"
          >
            Ikuti kampanye <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- key visual lokal */}
        <img
          src={asset(campaign.keyVisual.src)}
          alt={campaign.keyVisual.alt}
          width={campaign.keyVisual.width}
          height={campaign.keyVisual.height}
          loading="lazy"
          className="w-full rounded-lg"
        />
      </div>
    </Section>
  );
}

/** Kegiatan mendatang (maks 3) — tidak dirender bila belum ada agenda */
export function UpcomingEvents({ events }: { events: Event[] }) {
  if (events.length === 0) return null;
  return (
    <Section tone="muted" aria-labelledby="agenda">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <Eyebrow tone="red">Agenda</Eyebrow>
          <h2 id="agenda" className="text-3xl font-extrabold md:text-4xl">
            Kegiatan mendatang
          </h2>
        </div>
        <Link href="/kegiatan" className="inline-flex items-center gap-1 font-semibold text-red">
          Semua kegiatan <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {events.slice(0, 3).map((e) => (
          <li key={e.id}>
            <EventCard event={e} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Logo mitra — hanya yang penggunaan logonya disetujui (getPartners); tidak dirender bila kosong */
export function PartnerLogos({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;
  return (
    <Section tone="light" aria-labelledby="mitra" className="py-12! md:py-16!">
      <h2
        id="mitra"
        className="mb-8 text-center text-eyebrow font-semibold tracking-widest text-neutral-500 uppercase"
      >
        Berkolaborasi bersama
      </h2>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {partners.map((p) => {
          const logo = (
            // eslint-disable-next-line @next/next/no-img-element -- logo lokal, dimensi eksplisit
            <img
              src={asset(p.logo.src)}
              alt={p.logo.alt || p.name}
              width={p.logo.width}
              height={p.logo.height}
              loading="lazy"
              className="h-12 w-auto object-contain grayscale transition hover:grayscale-0"
            />
          );
          return (
            <li key={p.id}>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer" title={p.name}>
                  {logo}
                  <span className="sr-only"> (situs {p.name}, tab baru)</span>
                </a>
              ) : (
                logo
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
