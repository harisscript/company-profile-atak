import { z } from "zod";
import {
  baseDocument,
  dataSource,
  editorialReview,
  fileAsset,
  isoDate,
  mediaAsset,
  richText,
  seoFields,
  slug,
  socialLink,
} from "./common";
import { externalFormId } from "./site";

/** docs/planning/02-skema-data.md §7–9 */

export const contentSection = z.enum(["artikel", "data_insight", "siaran_pers"]);

export const ARTICLE_CATEGORIES = [
  "edukasi",
  "opini",
  "explainer",
  "panduan_praktis",
  "profil_tokoh",
  "podcast",
] as const;
export const INSIGHT_CATEGORIES = [
  "riset",
  "policy_brief",
  "fact_sheet",
  "infografis",
  "kaleidoskop_integritas",
  "laporan",
] as const;

export const contentCategory = z.enum([
  ...ARTICLE_CATEGORIES,
  ...INSIGHT_CATEGORIES,
  "siaran_pers",
]);

export const contentTheme = z.enum([
  "wisdom",
  "science",
  "spiritual",
  "korupsi_merusak_masa_depan",
  "integritas_menyelamatkan_layanan",
  "warga_berhak_menuntut",
  "populer_belum_tentu_berintegritas",
]);

export const contentSchema = baseDocument("content")
  .extend({
    slug,
    section: contentSection,
    category: contentCategory,
    title: z.string(),
    subtitle: z.string().optional(),
    themes: z.array(contentTheme),
    tags: z.array(slug),
    authorIds: z.array(z.string()),
    externalAuthors: z.array(z.string()).optional(),
    publishedAt: isoDate,
    abstract: z.string(),
    body: richText.optional(),
    keyFindings: z
      .array(z.object({ value: z.string(), label: z.string(), source: dataSource }))
      .optional(),
    coverImage: mediaAsset.optional(),
    file: fileAsset.optional(),
    dataset: fileAsset.optional(),
    externalUrl: z.url({ protocol: /^https$/ }).optional(),
    readingTime: z.number().int().positive().optional(),
    relatedProgramIds: z.array(z.string()).optional(),
    relatedContentIds: z.array(z.string()).optional(),
    campaignIds: z.array(z.string()).optional(),
    featured: z.boolean().optional(),
    language: z.enum(["id", "en"]),
    license: z.enum(["CC-BY-4.0", "CC-BY-NC-4.0", "all-rights-reserved"]).optional(),
    citation: z.string().optional(),
    sources: z.array(dataSource),
    profileSubject: z
      .object({
        personName: z.string(),
        consent: z.boolean(),
        notActiveElectoralCandidate: z.boolean(),
      })
      .optional(),
    sponsoredBy: z.string().optional(),
    editorialReview,
    seo: seoFields.optional(),
  })
  .superRefine((c, ctx) => {
    const inArticle = (ARTICLE_CATEGORIES as readonly string[]).includes(c.category);
    const inInsight = (INSIGHT_CATEGORIES as readonly string[]).includes(c.category);
    if (c.section === "artikel" && !inArticle)
      ctx.addIssue({ code: "custom", message: `kategori ${c.category} bukan kategori artikel` });
    if (c.section === "data_insight" && !inInsight)
      ctx.addIssue({
        code: "custom",
        message: `kategori ${c.category} bukan kategori data & insight`,
      });
    if (c.section === "siaran_pers" && c.category !== "siaran_pers")
      ctx.addIssue({ code: "custom", message: "section siaran_pers wajib kategori siaran_pers" });
    if (c.section === "data_insight" && c.sources.length === 0)
      ctx.addIssue({ code: "custom", message: "Data & Insight wajib memiliki sumber" });
    if (c.category === "profil_tokoh") {
      const p = c.profileSubject;
      if (!p?.consent || !p.notActiveElectoralCandidate)
        ctx.addIssue({
          code: "custom",
          message: "profil tokoh wajib consent & bukan peserta pemilu/pilkada aktif",
        });
      if (!c.editorialReview.legalReview)
        ctx.addIssue({ code: "custom", message: "profil tokoh wajib review hukum" });
    }
    if (c.section === "siaran_pers" && !c.editorialReview.approvedBy)
      ctx.addIssue({ code: "custom", message: "siaran pers wajib approval Brand Owner" });
  });

export const campaignSchema = baseDocument("campaign").extend({
  slug,
  title: z.string(),
  headline: z.string(),
  highlight: z.string().optional(),
  summary: z.string(),
  periodStart: isoDate,
  periodEnd: isoDate.optional(),
  keyVisual: mediaAsset,
  keyMessages: z.array(z.string()).min(1),
  actions: z.array(z.string()),
  hashtags: z.array(z.string().startsWith("#")),
  assets: z.array(
    z.object({
      label: z.string(),
      format: z.enum(["feed", "carousel", "story", "reels_cover", "poster", "quote_card"]),
      preview: mediaAsset,
      file: fileAsset,
    }),
  ),
  socialLinks: z.array(socialLink).optional(),
  relatedContentIds: z.array(z.string()).optional(),
  eventIds: z.array(z.string()).optional(),
  cta: z.object({
    label: z.string(),
    formId: externalFormId.optional(),
    href: z.string().optional(),
  }),
  /** Kampanye = materi strategis → approvedBy wajib */
  editorialReview: editorialReview.refine((r) => Boolean(r.approvedBy), {
    message: "kampanye wajib approval Brand Owner",
  }),
  seo: seoFields.optional(),
});
