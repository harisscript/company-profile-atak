import type { Metadata } from "next";
import { ProgramCard } from "@/components/features/program/program-card";
import { CtaButton } from "@/components/features/program/external-form-button";
import { PageHeader } from "@/components/shared/page-header";
import { Eyebrow, Section } from "@/components/shared/section";
import { getOrganization, getPrograms } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Program",
  description:
    "Tiga program pembuktian ATTACK: Integrity Class & Training, KALEIDOSKOP, serta Media Lab & Public Forum.",
  path: "/program",
});

/** docs/planning/03-sitemap-spesifikasi-halaman.md §4.1 */
export default async function ProgramPage() {
  const [programs, org] = await Promise.all([getPrograms(), getOrganization()]);
  return (
    <>
      <PageHeader
        eyebrow="Program pembuktian"
        title="Terlihat bekerja, bukan hanya berbicara"
        description="Program awal memadukan edukasi, kampanye, riset ringan, dan aktivasi komunitas."
        crumbs={[{ label: "Program", href: "/program" }]}
      />
      <Section tone="navy" className="pt-0! md:pt-0!">
        <ul className="grid gap-5 lg:grid-cols-3">
          {programs.map((p) => (
            <li key={p.id}>
              <ProgramCard program={p} />
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="light" aria-labelledby="peran">
        <Eyebrow tone="red">Peran strategis</Eyebrow>
        <h2 id="peran" className="mt-3 mb-8 text-3xl font-extrabold">
          Setiap program menjalankan satu peran
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {org.strategicRoles.map((r) => (
            <li key={r.key} className="rounded-lg border border-neutral-200 p-6">
              <p className="text-3xl font-extrabold text-red">{r.number}</p>
              <p className="mt-2 font-extrabold uppercase">{r.title}</p>
              <p className="mt-1 text-sm text-neutral-800">{r.description}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="muted">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold">
              Hadirkan program di instansi, kampus, atau komunitas Anda
            </h2>
            <p className="mt-2 text-neutral-800">
              Kami terbuka berkolaborasi dalam koridor edukasi publik.
            </p>
          </div>
          <CtaButton label="Ajukan Kolaborasi" formId="collaboration" />
        </div>
      </Section>
    </>
  );
}
