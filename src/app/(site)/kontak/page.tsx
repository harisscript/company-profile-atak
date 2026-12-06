import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, MapPin, Clock, Mail } from "lucide-react";
import { DONATION_ANCHOR } from "@/components/features/organisasi/donation-section";
import { CtaButton } from "@/components/features/program/external-form-button";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getOrganization, getSiteSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Kontak",
  description: "Hubungi ATTACK — Perkumpulan Aksi Talenta Anti Korupsi, Jakarta Selatan.",
  path: "/kontak",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §12 — tanpa embed peta (privasi & CSP) */
export default async function KontakPage() {
  const [site, org] = await Promise.all([getSiteSettings(), getOrganization()]);
  const a = site.contact.address;
  const fullAddress = `${a.street}, ${a.village}, ${a.district}, ${a.city}, ${a.province} ${a.postalCode}`;
  const mapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(fullAddress)}`;
  const emails = [
    { label: "Umum", value: site.contact.email },
    { label: "Media", value: site.contact.mediaEmail },
    { label: "Kemitraan", value: site.contact.partnershipEmail },
  ].filter((e): e is { label: string; value: string } => Boolean(e.value));

  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Hubungi kami"
        description="Untuk kolaborasi, media, dan informasi umum seputar ATTACK."
        crumbs={[{ label: "Kontak", href: "/kontak" }]}
      />
      <Section tone="light">
        <Alert className="mb-10 border-red/40 bg-red/5">
          <AlertTitle className="font-bold">Ingin melaporkan dugaan korupsi?</AlertTitle>
          <AlertDescription className="text-neutral-800">
            ATTACK tidak menerima laporan kasus. Gunakan panduan{" "}
            <Link href="/lapor" prefetch={false} className="font-semibold text-red-700 underline">
              Lapor Penyalahgunaan
            </Link>{" "}
            untuk melapor dengan aman ke kanal resmi yang berwenang.
          </AlertDescription>
        </Alert>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="flex gap-4">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-red" />
              <div>
                <p className="font-bold">{org.legalName}</p>
                <address className="text-neutral-800 not-italic">{fullAddress}</address>
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-red hover:underline"
                >
                  Buka di peta <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-red" />
              <div>
                <p className="font-bold">Jam layanan</p>
                <p className="text-neutral-800">{site.contact.officeHours}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-red" />
              <div>
                <p className="font-bold">Email</p>
                {emails.length ? (
                  <ul className="text-neutral-800">
                    {emails.map((e) => (
                      <li key={e.label}>
                        {e.label}:{" "}
                        <a href={`mailto:${e.value}`} className="text-red hover:underline">
                          {e.value}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-neutral-500">Alamat email resmi segera tersedia.</p>
                )}
              </div>
            </div>
          </div>
          <div className="space-y-5 rounded-lg bg-neutral-50 p-6">
            <p className="font-bold">Keperluan khusus</p>
            <CtaButton label="Ajukan Kolaborasi" formId="collaboration" />
            <CtaButton label="Permintaan Wawancara" formId="media-inquiry" variant="secondary" />
            <CtaButton label="Hubungi Tim Kemitraan" formId="partnership" variant="secondary" />
            <p className="border-t border-neutral-200 pt-4 text-sm text-neutral-800">
              Ingin mendukung lewat donasi?{" "}
              <Link
                href={`/gabung#${DONATION_ANCHOR}`}
                className="font-semibold text-red-700 underline"
              >
                Lihat cara donasi resmi
              </Link>
            </p>
          </div>
        </div>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NGO",
          name: "ATTACK",
          legalName: org.legalName,
          url: SITE_URL,
          address: {
            "@type": "PostalAddress",
            streetAddress: a.street,
            addressLocality: a.city,
            addressRegion: a.province,
            postalCode: a.postalCode,
            addressCountry: "ID",
          },
          ...(site.contact.email && {
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: site.contact.email,
              },
            ],
          }),
        }}
      />
    </>
  );
}
