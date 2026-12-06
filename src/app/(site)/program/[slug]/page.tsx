import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Icon } from "@/components/brand/icon";
import { EventCard } from "@/components/features/kegiatan/event-card";
import { CtaButton } from "@/components/features/program/external-form-button";
import { EmptyState } from "@/components/shared/empty-state";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { Eyebrow, Section } from "@/components/shared/section";
import { SourceNote } from "@/components/shared/source-note";
import { getEvents, getForm, getProgramBySlug, getPrograms } from "@/lib/content";
import { courseJsonLd, programCreativeWorkJsonLd } from "@/lib/jsonld";
import { AUDIENCE_LABEL, PROGRAM_STATUS_LABEL, STRATEGIC_ROLE_LABEL } from "@/lib/labels";
import { buildMetadata } from "@/lib/seo";
import { programSlug } from "@/lib/schemas";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPrograms()).map((p) => ({ slug: p.slug }));
}

async function load(params: Props["params"]) {
  const parsed = programSlug.safeParse((await params).slug);
  if (!parsed.success) return null;
  return getProgramBySlug(parsed.data);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load(params);
  if (!p) return {};
  return buildMetadata({
    ownOgImage: true,
    title: p.seo?.metaTitle ?? p.title,
    description: p.seo?.metaDescription ?? p.tagline,
    path: `/program/${p.slug}`,
  });
}

/** docs/planning/03-sitemap-spesifikasi-halaman.md §4.2 */
export default async function ProgramDetailPage({ params }: Props) {
  const p = await load(params);
  if (!p) notFound();

  const [upcoming, past, all] = await Promise.all([
    getEvents({ programId: p.id, when: "upcoming" }),
    getEvents({ programId: p.id, when: "past" }),
    getPrograms(),
  ]);
  const others = all.filter((o) => o.id !== p.id);
  // CTA melekat (mobile) hanya untuk CTA yang bisa diklik: link internal atau form yang sudah dibuka
  const forms = await Promise.all(p.ctas.map((c) => (c.formId ? getForm(c.formId) : null)));
  const stickyCta = p.ctas.find((c, i) => c.href || (forms[i]?.isOpen && forms[i]?.url));

  return (
    <>
      <PageHeader
        eyebrow={`Program ${p.number} · ${STRATEGIC_ROLE_LABEL[p.strategicRole]}`}
        title={p.title}
        description={p.subtitle ? `${p.subtitle} — ${p.tagline}` : p.tagline}
        crumbs={[
          { label: "Program", href: "/program" },
          { label: p.title, href: `/program/${p.slug}` },
        ]}
      >
        <p className="mt-4 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold">
          Status: {PROGRAM_STATUS_LABEL[p.programStatus]}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          {p.ctas.map((c, i) => (
            <CtaButton
              key={c.label}
              label={c.label}
              formId={c.formId}
              href={c.href}
              tone="navy"
              variant={i === 0 ? "brand" : "outline-light"}
            />
          ))}
        </div>
      </PageHeader>

      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <div>
              <Eyebrow tone="red">Latar belakang</Eyebrow>
              <p className="mt-3 text-lg text-neutral-800">{p.background}</p>
            </div>
            <div>
              <Eyebrow tone="red">Format</Eyebrow>
              <p className="mt-3 text-neutral-800">{p.format}</p>
            </div>
          </div>
          <aside className="rounded-lg bg-neutral-50 p-6">
            <p className="text-eyebrow font-semibold text-red uppercase">Untuk siapa</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.audiences.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm"
                >
                  {AUDIENCE_LABEL[a]}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section tone="navy" aria-labelledby="komponen">
        <Eyebrow>Komponen program</Eyebrow>
        <h2 id="komponen" className="mt-3 mb-8 text-3xl font-extrabold">
          Apa yang kami jalankan
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {p.components.map((c) => {
            const body = (
              <>
                <Icon name={c.icon ?? p.icon} className="size-7 text-gold" />
                <h3 className="mt-4 font-extrabold uppercase">{c.title}</h3>
                <p className="mt-2 text-sm text-neutral-300">{c.description}</p>
                {c.href && (
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                    Buka <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                )}
              </>
            );
            return (
              <li key={c.title}>
                {c.href ? (
                  <Link
                    href={c.href}
                    className="block h-full rounded-lg border border-white/10 bg-navy-800 p-6 hover:border-gold/70"
                  >
                    {body}
                  </Link>
                ) : (
                  <div className="h-full rounded-lg border border-white/10 bg-navy-800 p-6">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section tone="light" aria-labelledby="hasil">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow tone="red">Hasil yang diharapkan</Eyebrow>
            <h2 id="hasil" className="mt-3 mb-6 text-2xl font-extrabold">
              Ukuran keberhasilan
            </h2>
            {p.outcomes.length || p.kpis.length ? (
              <>
                <ul className="space-y-2">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-2">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-red" />
                      {o}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {p.kpis.map((k) => (
                    <div key={k.label} className="rounded-lg border border-neutral-200 p-4">
                      <p className="text-3xl font-extrabold text-red tabular-nums">
                        {k.value.toLocaleString("id-ID")}
                        {k.unit && <span className="ml-1 text-base">{k.unit}</span>}
                      </p>
                      <p className="text-sm">{k.label}</p>
                      <SourceNote source={k.source} className="mt-2" />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <EmptyState
                title="Target & capaian menyusul"
                description="Target dan capaian program akan dipublikasikan beserta sumber dan tanggal datanya."
              />
            )}
          </div>
          <div>
            <Eyebrow tone="red">Kegiatan</Eyebrow>
            <h2 className="mt-3 mb-6 text-2xl font-extrabold">Agenda & arsip</h2>
            {upcoming.length || past.length ? (
              <ul className="space-y-3">
                {[...upcoming, ...past.slice(0, 3)].map((e) => (
                  <li key={e.id}>
                    <EventCard event={e} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="Belum ada kegiatan terjadwal"
                description="Jadwal kegiatan program ini akan diumumkan di halaman Kegiatan."
              >
                <Link href="/kegiatan" className="text-sm font-semibold text-red hover:underline">
                  Lihat semua kegiatan →
                </Link>
              </EmptyState>
            )}
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-label="Program lain">
        <p className="mb-6 text-eyebrow font-semibold text-red uppercase">Program lain</p>
        <ul className="grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.id}>
              <Link
                href={`/program/${o.slug}`}
                className="group flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-5 hover:border-red"
              >
                <span>
                  <span className="text-sm font-bold text-red">{o.number}</span>
                  <span className="ml-3 font-extrabold">{o.title}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 text-red transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      {stickyCta && (
        // CTA melekat di bawah layar khusus mobile (dokumen 04: "sticky bottom di mobile").
        // Ruang di bawah halaman disediakan lewat body:has([data-sticky-cta]) di globals.css.
        <div
          data-sticky-cta
          data-print-hide
          className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
        >
          <CtaButton
            label={stickyCta.label}
            formId={stickyCta.formId}
            href={stickyCta.href}
            showNote={false}
            className="w-full"
          />
        </div>
      )}
      <JsonLd
        data={
          p.slug === "integrity-class" ? courseJsonLd(p, upcoming) : programCreativeWorkJsonLd(p)
        }
      />
    </>
  );
}
