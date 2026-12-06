import "server-only";
import { cache } from "react";
import type {
  BoardMemberView,
  BoardType,
  ContentQuery,
  ContentSection,
  ContentSummary,
  ExternalFormId,
  FaqGroup,
  MediaKit,
  NavItem,
  Paginated,
  ProgramSlug,
} from "@/types";
import type { ExplorerDoc } from "@/lib/content-query";
import { BRAND_ASSETS } from "@/lib/brand-assets.generated";
import { isEventPast, todayISO } from "@/lib/events";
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

/** Anggota organ aktif (periode belum berakhir) yang sudah memberi consent, terurut rank */
export const getBoard = cache(async (board: BoardType): Promise<BoardMemberView[]> => {
  const { people, boardMemberships } = getStore();
  const today = todayISO();
  return published(boardMemberships)
    .filter((m) => m.board === board && (!m.periodEnd || m.periodEnd >= today))
    .sort((a, b) => Number(b.isChair) - Number(a.isChair) || a.rank - b.rank)
    .flatMap((membership) => {
      const person = published(people).find((p) => p.id === membership.personId);
      return person?.consent.granted ? [{ person, membership }] : [];
    });
});

export const getSpokespersons = cache(async () =>
  published(getStore().people).filter((p) => p.spokesperson && p.consent.granted),
);

export const getEventBySlug = cache(
  async (slug: string) => published(getStore().events).find((e) => e.slug === slug) ?? null,
);

export const getEventSlugs = cache(async () => published(getStore().events).map((e) => e.slug));

export const getEvents = cache(
  async (opts: { when?: "upcoming" | "past"; programId?: string; campaignId?: string } = {}) => {
    const now = Date.now();
    return published(getStore().events)
      .filter((e) => !opts.programId || e.programId === opts.programId)
      .filter((e) => !opts.campaignId || e.campaignId === opts.campaignId)
      .filter((e) => !opts.when || isEventPast(e, now) === (opts.when === "past"))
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
  const today = todayISO();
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

/** Dokumen ringan untuk explorer (listing + pencarian client-side) — dokumen 03 §5 */
export const getContentList = cache(async (section: ContentSection): Promise<ExplorerDoc[]> => {
  const { contents, people } = getStore();
  return published(contents)
    .filter((c) => c.section === section)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((c) => ({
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
      year: Number(c.publishedAt.slice(0, 4)),
      authors: [
        ...c.authorIds.flatMap((id) => people.find((p) => p.id === id)?.fullName ?? []),
        ...(c.externalAuthors ?? []),
      ],
    }));
});

export const getContentSlugs = cache(async (section: ContentSection) =>
  published(getStore().contents)
    .filter((c) => c.section === section)
    .map((c) => c.slug),
);

export const getContentByIds = cache(async (ids: string[]) =>
  published(getStore().contents).filter((c) => ids.includes(c.id)),
);

export const getPeopleByIds = cache(async (ids: string[]) =>
  published(getStore().people).filter((p) => ids.includes(p.id) && p.consent.granted),
);

export const getCampaignBySlug = cache(
  async (slug: string) => published(getStore().campaigns).find((c) => c.slug === slug) ?? null,
);

export const getCampaignSlugs = cache(async () =>
  published(getStore().campaigns).map((c) => c.slug),
);

const LOGO_LABEL: Record<string, string> = {
  horizontal: "Horizontal (utama)",
  stacked: "Vertikal / stacked",
  symbol: "Logogram",
};
const TONE_LABEL: Record<string, { label: string; variant: MediaKit["logos"][number]["variant"] }> =
  {
    "on-dark": { label: "warna, untuk latar gelap", variant: "white" },
    "on-light": { label: "warna, untuk latar terang", variant: "full-color" },
    "mono-white": { label: "monokrom putih", variant: "mono-white" },
    "mono-black": { label: "monokrom hitam", variant: "mono-black" },
  };

/** Media kit + daftar file logo resmi untuk diunduh (dibangun dari aset hasil generate) */
export const getMediaKit = cache(async (): Promise<MediaKit> => {
  const kit = getStore().mediaKit;
  const logos = Object.entries(BRAND_ASSETS.downloads).map(([name, d]) => {
    const [, lockup, ...rest] = name.split("-") as [
      string,
      "horizontal" | "stacked" | "symbol",
      ...string[],
    ];
    const tone = TONE_LABEL[rest.join("-")]!;
    return {
      label: `${LOGO_LABEL[lockup]} — ${tone.label}`,
      variant: tone.variant,
      lockup,
      png: {
        url: `/brand/download/${name}.png`,
        fileName: `attack-${name}.png`,
        mimeType: "image/png",
        sizeBytes: d.sizeBytes,
      },
      preview: {
        src: `/brand/download/${name}-preview.png`,
        alt: `Logo ATTACK ${LOGO_LABEL[lockup]} ${tone.label}`,
        width: d.width,
        height: d.height,
      },
    };
  });
  return { ...kit, logos: kit.logos.length ? kit.logos : logos };
});
