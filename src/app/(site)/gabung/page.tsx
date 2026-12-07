import type { Metadata } from "next";
import Link from "next/link";
import { IconCircle } from "@/components/brand/icon";
import { DonationSection } from "@/components/features/organisasi/donation-section";
import { CtaButton } from "@/components/features/program/external-form-button";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { getSiteSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import type { ExternalFormId } from "@/types";

export const metadata: Metadata = buildMetadata({
  title: "Gabung Aktivitas",
  description:
    "Bergabung dengan ATTACK sebagai relawan, peserta Integrity Class, mitra edukasi, media partner, atau mitra strategis — atau dukung lewat donasi sukarela.",
  path: "/gabung",
});

const PATHS: {
  title: string;
  who: string;
  get: string;
  icon: string;
  cta: string;
  formId: ExternalFormId;
  note?: { label: string; href: string };
}[] = [
  {
    title: "Relawan Aktivitas ATTACK",
    who: "Warga muda dan publik umum",
    get: "Terlibat langsung dalam kampanye, kelas, dan aktivasi komunitas integritas.",
    icon: "users",
    cta: "Daftar Relawan",
    formId: "join-movement",
  },
  {
    title: "Peserta Integrity Class",
    who: "Publik dan komunitas",
    get: "Belajar integritas, konflik kepentingan, dan kepemimpinan bersih secara praktis.",
    icon: "graduation-cap",
    cta: "Daftar Kelas",
    formId: "integrity-class",
  },
  {
    title: "Training Instansi",
    who: "Aparatur, pejabat, dan instansi pemerintah",
    get: "Pelatihan kepemimpinan berintegritas yang disesuaikan dengan kebutuhan instansi.",
    icon: "shield-check",
    cta: "Ajukan Training",
    formId: "institution-training",
  },
  {
    title: "Mitra Edukasi",
    who: "Akademisi, lembaga pendidikan, organisasi kepemudaan, komunitas sipil, tokoh agama & masyarakat",
    get: "Kolaborasi program edukasi, campus tour, dan diskusi publik dalam koridor non-partisan.",
    icon: "book-open",
    cta: "Ajukan Kolaborasi",
    formId: "collaboration",
    note: { label: "Lihat komitmen non-partisan kami", href: "/transparansi" },
  },
  {
    title: "Media Partner",
    who: "Media massa, podcast, dan kanal digital",
    get: "Akses narasumber, data, dan materi resmi untuk liputan integritas kepemimpinan.",
    icon: "megaphone",
    cta: "Hubungi Tim Media",
    formId: "media-inquiry",
  },
  {
    title: "Mitra Strategis & Donor",
    who: "Jejaring profesional, donor, dan lembaga pendukung",
    get: "Mendukung program pembuktian dengan prinsip independensi pendanaan yang transparan.",
    icon: "star",
    cta: "Hubungi Tim Kemitraan",
    formId: "partnership",
    note: { label: "Prinsip independensi pendanaan", href: "/transparansi" },
  },
];

/** docs/planning/03-sitemap-spesifikasi-halaman.md §11 */
export default async function GabungPage() {
  const site = await getSiteSettings();
  return (
    <>
      <PageHeader
        eyebrow="Gabung aktivitas"
        title="Menaikkan standar integritas, bersama"
        description="Pilih cara Anda terlibat. Semua kolaborasi berada dalam koridor edukasi publik yang non-partisan."
        crumbs={[{ label: "Gabung Aktivitas", href: "/gabung" }]}
      />
      <Section tone="light">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PATHS.map((p) => (
            <li
              key={p.title}
              className="flex flex-col gap-4 rounded-lg border border-neutral-200 p-6"
            >
              <IconCircle name={p.icon} tone="red" />
              <div>
                <h2 className="text-lg font-extrabold uppercase">{p.title}</h2>
                <p className="mt-1 text-sm font-semibold text-neutral-500">{p.who}</p>
              </div>
              <p className="flex-1 text-sm text-neutral-800">{p.get}</p>
              {p.note && (
                <Link href={p.note.href} className="text-sm font-semibold text-red hover:underline">
                  {p.note.label} →
                </Link>
              )}
              <CtaButton label={p.cta} formId={p.formId} className="w-full" />
            </li>
          ))}
        </ul>
      </Section>
      <DonationSection donation={site.donation} />
      <Section tone="light">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold">Ikuti kabar terbaru</h2>
            <p className="mt-2 text-neutral-800">
              Dapatkan informasi kelas, kampanye, dan publikasi terbaru ATTACK.
            </p>
          </div>
          <CtaButton label="Berlangganan Newsletter" formId="newsletter" variant="secondary" />
        </div>
      </Section>
    </>
  );
}
