import "server-only";
import { cache } from "react";
import type {
  ContentQuery,
  ContentSection,
  ContentSummary,
  ExternalFormId,
  FaqGroup,
  NavItem,
  Paginated,
  ProgramSlug,
} from "@/types";
import { getStore } from "./store";

/**
 * REPOSITORY LAYER — satu-satunya pintu akses konten untuk halaman & komponen (ADR-003).
 * Signature sesuai docs/planning/01-arsitektur-folder.md §3; implementasi diganti saat migrasi CMS.
 */

const published = <T extends { status: string }>(items: T[]) =>
  items.filter((i) => i.status === "published");

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export const getSiteSettings = cache(async () => getStore().siteSettings);

export const getNavigation = cache(async (location: "header" | "footer"): Promise<NavItem[]> =>
  getStore()
    .navigation.filter((n) => n.location === location || n.location === "both")
    .sort(byOrder),
);

export const getFeatureCards = cache(async () => [...getStore().featureCards].sort(byOrder));

export const getOrganization = cache(async () => getStore().organization);

export const getLegalDocuments = cache(async () =>
  published(getStore().legalDocuments).sort(byOrder),
);

export const getPrograms = cache(async () => published(getStore().programs).sort(byOrder));

export const getProgramBySlug = cache(
  async (slug: ProgramSlug) => published(getStore().programs).find((p) => p.slug === slug) ?? null,
);

export const getEvents = cache(
  async (opts: { when?: "upcoming" | "past"; programId?: string; campaignId?: string } = {}) => {
    const now = Date.now();
    return published(getStore().events)
      .filter((e) => !opts.programId || e.programId === opts.programId)
      .filter((e) => !opts.campaignId || e.campaignId === opts.campaignId)
      .filter((e) => {
        if (!opts.when) return true;
        const end = new Date(e.endAt ?? e.startAt).getTime();
        return opts.when === "upcoming" ? end >= now : end < now;
      })
      .sort((a, b) =>
        opts.when === "past"
          ? b.startAt.localeCompare(a.startAt)
          : a.startAt.localeCompare(b.startAt),
      );
  },
);

export const getContent = cache(async (q: ContentQuery): Promise<Paginated<ContentSummary>> => {
  const pageSize = q.pageSize ?? 9;
  const page = Math.max(1, q.page ?? 1);
  const items = published(getStore().contents)
    .filter((c) => c.section === q.section)
    .filter((c) => !q.category || c.category === q.category)
    .filter((c) => !q.theme || c.themes.includes(q.theme))
    .filter((c) => !q.tag || c.tags.includes(q.tag))
    .filter((c) => !q.year || c.publishedAt.startsWith(String(q.year)))
    .sort((a, b) =>
      q.sort === "title"
        ? a.title.localeCompare(b.title, "id")
        : q.sort === "oldest"
          ? a.publishedAt.localeCompare(b.publishedAt)
          : b.publishedAt.localeCompare(a.publishedAt),
    );
  const total = items.length;
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize).map((c) => ({
      id: c.id,
      slug: c.slug,
      section: c.section,
      category: c.category,
      title: c.title,
      themes: c.themes,
      tags: c.tags,
      publishedAt: c.publishedAt,
      abstract: c.abstract,
      coverImage: c.coverImage,
      readingTime: c.readingTime,
      hasFile: Boolean(c.file),
    })),
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
});

export const getContentBySlug = cache(
  async (section: ContentSection, slug: string) =>
    published(getStore().contents).find((c) => c.section === section && c.slug === slug) ?? null,
);

export const getCampaigns = cache(async (opts: { active?: boolean } = {}) => {
  const today = new Date().toISOString().slice(0, 10);
  return published(getStore().campaigns)
    .filter((c) => {
      if (opts.active === undefined) return true;
      const isActive = c.periodStart <= today && (!c.periodEnd || c.periodEnd >= today);
      return opts.active === isActive;
    })
    .sort((a, b) => b.periodStart.localeCompare(a.periodStart));
});

export const getChecklist = cache(async () => {
  const { checklistIndicators, checklistCriteria } = getStore();
  return {
    indicators: [...checklistIndicators].sort(byOrder),
    criteria: [...checklistCriteria].sort(byOrder),
  };
});

export const getOfficialChannels = cache(async () =>
  [...getStore().officialChannels].sort(byOrder),
);

export const getGovernance = cache(async () => ({
  policies: published(getStore().policies),
  commitments: [...getStore().governanceCommitments].sort(byOrder),
}));

export const getFinancialReports = cache(async () =>
  published(getStore().financialReports).sort((a, b) => b.fiscalYear - a.fiscalYear),
);

export const getForm = cache(async (id: ExternalFormId) => {
  const form = getStore().externalForms.find((f) => f.id === id);
  if (!form) throw new Error(`Form eksternal tidak ditemukan: ${id}`);
  return form;
});

/** Hanya mitra dengan izin pemakaian logo */
export const getPartners = cache(async () =>
  published(getStore().partners)
    .filter((p) => p.logoUsageApproved)
    .sort(byOrder),
);

export const getFaq = cache(async (group: FaqGroup) =>
  published(getStore().faqs)
    .filter((f) => f.group === group)
    .sort(byOrder),
);

export const getContextStats = cache(async () => [...getStore().contextStats].sort(byOrder));

export const getParticipationStats = cache(async () =>
  [...getStore().participationStats].sort(byOrder),
);
