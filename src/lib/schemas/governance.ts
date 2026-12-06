import { z } from "zod";
import { baseDocument, fileAsset, isoDate, mediaAsset, richText, slug, videoAsset } from "./common";

/** docs/planning/02-skema-data.md §9–11 */

export const checklistIndicatorSchema = z.object({
  id: z.string(),
  key: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
  order: z.number().int(),
});

export const checklistCriterionSchema = z.object({
  id: z.string(),
  indicatorId: z.string(),
  question: z.string(),
  guidance: z.string(),
  referenceUrl: z.url({ protocol: /^https$/ }).optional(),
  order: z.number().int(),
});

export const officialChannelSchema = z.object({
  id: z.string(),
  institution: z.string(),
  channelName: z.string(),
  scope: z.string(),
  url: z.url({ protocol: /^https$/ }),
  otherContacts: z.array(z.string()).optional(),
  anonymousSupported: z.boolean(),
  lastVerifiedAt: isoDate,
  order: z.number().int(),
});

export const policyDocumentSchema = baseDocument("policyDocument").extend({
  slug,
  type: z.enum([
    "kode_etik",
    "non_partisan_independensi",
    "pedoman_kolaborasi",
    "sop_pernyataan_publik",
    "konflik_kepentingan",
    "anti_gratifikasi",
    "penerimaan_dana",
    "privasi_data",
    "policy_statement",
  ]),
  title: z.string(),
  summary: z.string(),
  effectiveDate: isoDate,
  version: z.string(),
  file: fileAsset.optional(),
  body: richText.optional(),
  publicVersion: z.boolean(),
});

export const governanceCommitmentSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.enum(["done", "in_progress", "planned"]),
  targetDate: isoDate.optional(),
  evidenceUrl: z.string().optional(),
  order: z.number().int(),
});

const fundingSourceType = z.enum([
  "iuran_anggota",
  "donasi_individu",
  "donasi_korporasi",
  "hibah_domestik",
  "hibah_internasional",
  "sponsorship",
  "program_berbayar",
  "lainnya",
]);

const financialLineItem = z.object({
  label: z.string(),
  amountIDR: z.number().int(),
  sourceType: fundingSourceType.optional(),
  programId: z.string().optional(),
});

export const financialReportSchema = baseDocument("financialReport").extend({
  slug,
  fiscalYear: z.number().int().min(2026),
  periodStart: isoDate,
  periodEnd: isoDate,
  title: z.string(),
  auditStatus: z.enum(["audited", "unaudited", "in_audit"]),
  auditor: z.object({ firmName: z.string(), licenseNumber: z.string().optional() }).optional(),
  auditOpinion: z.enum(["wtp", "wdp", "tw", "tmp"]).optional(),
  summary: z.object({
    totalIncomeIDR: z.number().int(),
    totalExpenseIDR: z.number().int(),
    netAssetsEndIDR: z.number().int().optional(),
    income: z.array(financialLineItem),
    expense: z.array(financialLineItem),
    programExpenseRatio: z.number().min(0).max(100).optional(),
  }),
  file: fileAsset,
  notes: richText.optional(),
  publishedAt: isoDate,
});

export const partnerSchema = baseDocument("partner").extend({
  slug,
  name: z.string(),
  kind: z.enum([
    "akademisi",
    "lembaga_pendidikan",
    "media",
    "komunitas_sipil",
    "organisasi_kepemudaan",
    "tokoh_agama_masyarakat",
    "jejaring_profesional",
    "donor",
    "sponsor",
    "pemerintah",
  ]),
  logo: mediaAsset,
  url: z.url({ protocol: /^https$/ }).optional(),
  /** Izin pemakaian logo — partner tanpa izin tidak boleh tampil */
  logoUsageApproved: z.boolean(),
  activeFrom: z.number().int().optional(),
  activeTo: z.number().int().optional(),
  order: z.number().int(),
});

export const mediaKitSchema = z.object({
  boilerplate: z.string(),
  logos: z.array(
    z.object({
      label: z.string(),
      variant: z.enum(["full-color", "white", "dark", "mono-black", "mono-white"]),
      lockup: z.enum(["horizontal", "stacked", "symbol"]),
      /** SVG resmi belum tersedia (ATTACK mengirim PNG) */
      svg: fileAsset.optional(),
      png: fileAsset,
      preview: mediaAsset,
    }),
  ),
  logoRulesSummary: z.array(z.string()),
  colorPalette: z.array(
    z.object({
      name: z.string(),
      hex: z.string().regex(/^#[0-9A-F]{6}$/),
      meaning: z.string(),
      ratio: z.number(),
    }),
  ),
  factSheet: fileAsset.optional(),
  onePager: fileAsset.optional(),
  companyProfile: fileAsset.optional(),
  profileVideo: videoAsset.optional(),
  officialPhotos: z.array(z.object({ caption: z.string(), image: mediaAsset, file: fileAsset })),
  spokespersonIds: z.array(z.string()),
  mediaContact: z.object({
    name: z.string().optional(),
    email: z.email().optional(),
    phone: z.string().optional(),
  }),
  mediaFaqIds: z.array(z.string()),
});
