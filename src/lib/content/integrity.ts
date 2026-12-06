import type { ContentStore } from "./load";

/**
 * Pemeriksaan integritas lintas-dokumen yang tidak bisa diekspresikan oleh skema per-dokumen.
 * docs/planning/02-skema-data.md §13. Error = build gagal; warning = dicetak saja.
 */

export type IntegrityReport = { errors: string[]; warnings: string[] };

/** Angka placeholder dari mockup Brand Identity — tidak boleh dipublikasi tanpa data riil. */
const MOCKUP_PLACEHOLDER_VALUES = new Set([100_000, 250, 1_200, 34]);

const OFFICIAL_CHANNEL_MAX_AGE_DAYS = 90;

function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const v of values) (seen.has(v) ? dup : seen).add(v);
  return [...dup];
}

export function checkIntegrity(
  store: Omit<ContentStore, never>,
  now: Date = new Date(),
): IntegrityReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  // --- ID & slug unik ---
  const allIds = [
    store.organization.id,
    ...store.legalDocuments.map((d) => d.id),
    ...store.programs.map((d) => d.id),
    ...store.events.map((d) => d.id),
    ...store.people.map((d) => d.id),
    ...store.boardMemberships.map((d) => d.id),
    ...store.contents.map((d) => d.id),
    ...store.campaigns.map((d) => d.id),
    ...store.partners.map((d) => d.id),
    ...store.faqs.map((d) => d.id),
    ...store.policies.map((d) => d.id),
    ...store.financialReports.map((d) => d.id),
  ];
  for (const id of duplicates(allIds)) errors.push(`ID duplikat: ${id}`);

  const slugGroups: Record<string, string[]> = {
    program: store.programs.map((p) => p.slug),
    event: store.events.map((e) => e.slug),
    person: store.people.map((p) => p.slug),
    campaign: store.campaigns.map((c) => c.slug),
    policy: store.policies.map((p) => p.slug),
  };
  for (const section of ["artikel", "data_insight", "siaran_pers"] as const) {
    slugGroups[`content:${section}`] = store.contents
      .filter((c) => c.section === section)
      .map((c) => c.slug);
  }
  for (const [type, slugs] of Object.entries(slugGroups)) {
    for (const s of duplicates(slugs)) errors.push(`Slug duplikat pada ${type}: ${s}`);
  }

  // --- Referensi antar dokumen ---
  const idSet = new Set(allIds);
  const ref = (owner: string, field: string, id: string | undefined) => {
    if (id && !idSet.has(id)) errors.push(`${owner}.${field} merujuk ID tidak ada: ${id}`);
  };
  const formIds = new Set(store.externalForms.map((f) => f.id));
  const refForm = (owner: string, id: string | undefined) => {
    if (id && !formIds.has(id as never)) errors.push(`${owner} merujuk form tidak ada: ${id}`);
  };

  for (const p of store.programs) {
    p.relatedContentIds.forEach((id) => ref(p.id, "relatedContentIds", id));
    p.partnerIds?.forEach((id) => ref(p.id, "partnerIds", id));
    p.ctas.forEach((c) => {
      refForm(`${p.id}.ctas`, c.formId);
      if (!c.formId && !c.href) errors.push(`${p.id}: CTA "${c.label}" tanpa formId/href`);
    });
  }
  for (const e of store.events) {
    ref(e.id, "programId", e.programId);
    ref(e.id, "campaignId", e.campaignId);
    e.partnerIds?.forEach((id) => ref(e.id, "partnerIds", id));
    refForm(`${e.id}.registration`, e.registration?.formId);
  }
  for (const c of store.contents) {
    c.authorIds.forEach((id) => ref(c.id, "authorIds", id));
    c.relatedProgramIds?.forEach((id) => ref(c.id, "relatedProgramIds", id));
    c.relatedContentIds?.forEach((id) => ref(c.id, "relatedContentIds", id));
    c.campaignIds?.forEach((id) => ref(c.id, "campaignIds", id));
  }
  for (const c of store.campaigns) {
    c.relatedContentIds?.forEach((id) => ref(c.id, "relatedContentIds", id));
    c.eventIds?.forEach((id) => ref(c.id, "eventIds", id));
    refForm(`${c.id}.cta`, c.cta.formId);
  }
  for (const m of store.boardMemberships) {
    ref(m.id, "personId", m.personId);
    ref(m.id, "appointmentBasisId", m.appointmentBasisId);
  }
  store.organization.manifesto?.signedBy.forEach((id) => ref("manifesto", "signedBy", id));

  // --- Consent data pribadi (UU PDP) ---
  const shownPersonIds = new Set([
    ...store.boardMemberships.map((m) => m.personId),
    ...store.contents.flatMap((c) => c.authorIds),
    ...(store.organization.manifesto?.signedBy ?? []),
  ]);
  for (const p of store.people) {
    if (shownPersonIds.has(p.id) && !p.consent.granted)
      errors.push(`${p.id} ditampilkan tanpa consent publikasi`);
    if (p.photo && !p.consent.scope.includes("photo"))
      errors.push(`${p.id}: foto tanpa consent scope "photo"`);
    if (p.affiliation?.showPublicly && !p.consent.scope.includes("affiliation"))
      errors.push(`${p.id}: afiliasi ditampilkan tanpa consent scope "affiliation"`);
    if (p.spokesperson?.quotes.length && !p.consent.scope.includes("quotes"))
      errors.push(`${p.id}: kutipan tanpa consent scope "quotes"`);
  }

  // --- Angka publik ---
  for (const s of store.participationStats) {
    if (MOCKUP_PLACEHOLDER_VALUES.has(s.value) && /mockup|placeholder/i.test(s.source.label))
      errors.push(`Statistik "${s.label}" memakai angka placeholder mockup`);
  }

  // --- Hero ---
  const { headline, highlight } = store.siteSettings.hero;
  if (!headline.includes(highlight))
    errors.push(`hero.highlight "${highlight}" bukan bagian dari headline`);

  // --- Checklist KALEIDOSKOP ---
  const indicatorIds = new Set(store.checklistIndicators.map((i) => i.id));
  for (const c of store.checklistCriteria) {
    if (!indicatorIds.has(c.indicatorId))
      errors.push(`Kriteria ${c.id} merujuk indikator tidak ada: ${c.indicatorId}`);
  }
  for (const i of store.checklistIndicators) {
    const n = store.checklistCriteria.filter((c) => c.indicatorId === i.id).length;
    if (n < 3) errors.push(`Indikator "${i.title}" baru punya ${n} pertanyaan (minimal 3)`);
  }

  // --- Kanal resmi: verifikasi berkala ---
  for (const ch of store.officialChannels) {
    const ageDays = (now.getTime() - new Date(ch.lastVerifiedAt).getTime()) / 86_400_000;
    if (ageDays > OFFICIAL_CHANNEL_MAX_AGE_DAYS)
      warnings.push(
        `Tautan kanal resmi ${ch.institution} terakhir diverifikasi ${Math.floor(ageDays)} hari lalu`,
      );
  }

  // --- Mitra tanpa izin logo (tidak ditampilkan, hanya diperingatkan) ---
  for (const p of store.partners) {
    if (!p.logoUsageApproved)
      warnings.push(`Mitra ${p.name} belum memiliki izin logo — disembunyikan`);
  }

  return { errors, warnings };
}
