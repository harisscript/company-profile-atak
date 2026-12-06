import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaButton } from "@/components/features/program/external-form-button";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { Eyebrow, Section } from "@/components/shared/section";
import { getEventBySlug, getEventSlugs, getPrograms } from "@/lib/content";
import { isEventPast } from "@/lib/events";
import { EVENT_MODE_LABEL, EVENT_TYPE_LABEL } from "@/lib/labels";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { slugParams } from "@/lib/static-params";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return slugParams(await getEventSlugs());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await getEventBySlug((await params).slug);
  if (!e) return {};
  return buildMetadata({
    ownOgImage: true,
    title: e.title,
    description: e.summary,
    path: `/kegiatan/${e.slug}`,
  });
}

const dtFmt = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

export default async function KegiatanDetailPage({ params }: Props) {
  const e = await getEventBySlug((await params).slug);
  if (!e) notFound();
  const program = (await getPrograms()).find((p) => p.id === e.programId);
  const isPast = isEventPast(e);

  return (
    <>
      <PageHeader
        eyebrow={EVENT_TYPE_LABEL[e.type]}
        title={e.title}
        description={e.summary}
        crumbs={[
          { label: "Kegiatan", href: "/kegiatan" },
          { label: e.title, href: `/kegiatan/${e.slug}` },
        ]}
      >
        {!isPast && e.registration && (
          <div className="mt-6">
            <CtaButton label="Daftar" formId={e.registration.formId} tone="navy" />
          </div>
        )}
      </PageHeader>
      <Section tone="light">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-neutral-500 uppercase">Waktu</dt>
            <dd className="font-semibold">{dtFmt.format(new Date(e.startAt))} WIB</dd>
          </div>
          <div>
            <dt className="text-xs text-neutral-500 uppercase">Tempat</dt>
            <dd className="font-semibold">
              {e.venue ? `${e.venue.name}, ${e.venue.city}` : EVENT_MODE_LABEL[e.mode]}
            </dd>
          </div>
          {program && (
            <div>
              <dt className="text-xs text-neutral-500 uppercase">Program</dt>
              <dd>
                <Link
                  href={`/program/${program.slug}`}
                  className="font-semibold text-red hover:underline"
                >
                  {program.title}
                </Link>
              </dd>
            </div>
          )}
        </dl>
        {e.body && <p className="mt-8 max-w-[68ch] text-neutral-800">{e.body}</p>}
        {e.report && (
          <div className="mt-10">
            <Eyebrow tone="red">Laporan kegiatan</Eyebrow>
            {e.report.participants !== undefined && (
              <p className="mt-3 text-3xl font-extrabold text-red">
                {e.report.participants.toLocaleString("id-ID")} peserta
              </p>
            )}
            <ul className="mt-4 list-disc space-y-1 pl-5">
              {e.report.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: e.title,
          description: e.summary,
          startDate: e.startAt,
          endDate: e.endAt,
          eventAttendanceMode:
            e.mode === "online"
              ? "https://schema.org/OnlineEventAttendanceMode"
              : e.mode === "hybrid"
                ? "https://schema.org/MixedEventAttendanceMode"
                : "https://schema.org/OfflineEventAttendanceMode",
          location: e.venue
            ? {
                "@type": "Place",
                name: e.venue.name,
                address: `${e.venue.city}, ${e.venue.province}`,
              }
            : { "@type": "VirtualLocation", url: `${SITE_URL}/kegiatan/${e.slug}` },
          organizer: { "@type": "NGO", name: "ATTACK", url: SITE_URL },
        }}
      />
    </>
  );
}
