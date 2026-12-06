import { z } from "zod";
import {
  address,
  baseDocument,
  fileAsset,
  isoDate,
  mediaAsset,
  richText,
  seoFields,
  videoAsset,
} from "./common";

/** docs/planning/02-skema-data.md §4 — sumber isi: docs/planning/00-konteks-lembaga.md */

export const brandCoreSchema = z.object({
  strategicPremise: z.string(),
  identityStatement: z.string(),
  positioningStatement: z.string(),
  purpose: z.string(),
  vision: z.string(),
  missions: z.array(z.string()).min(1),
  coreMessage: z.string(),
  brandPromise: z.string(),
  mainStrategy: z.string(),
  differentiation: z.string(),
  closingLine: z.string(),
  /** Rumusan penutup resmi (Standar Materi Komunikasi) */
  closingStatement: z.string(),
});

export const strategicRoleKey = z.enum([
  "edukasi_publik",
  "standar_integritas",
  "konsolidasi_warga",
]);

const titled = z.object({ title: z.string(), description: z.string() });

export const organizationSchema = baseDocument("organization").extend({
  legalName: z.string(),
  shortName: z.literal("ATTACK"),
  acronymExpansion: z.string(),
  entityForm: z.literal("perkumpulan"),
  /** Tanggal akta pendirian — belum dikonfirmasi (dokumen 00 §10) */
  foundedDate: isoDate.optional(),
  brandCore: brandCoreSchema,
  strategicRoles: z
    .array(
      z.object({
        key: strategicRoleKey,
        number: z.number().int(),
        title: z.string(),
        description: z.string(),
      }),
    )
    .length(3),
  differentiationBoundaries: z.array(z.string()).length(3),
  values: z.array(
    z.object({ title: z.string(), description: z.string().optional(), icon: z.string() }),
  ),
  personality: z.array(z.string()),
  approach: z
    .array(
      z.object({
        key: z.enum(["wisdom", "science", "spiritual"]),
        title: z.string(),
        subtitle: z.string(),
        description: z.string(),
        icon: z.string(),
      }),
    )
    .length(3),
  guardrails: z.array(titled).length(6),
  ruleOfEngagement: z.string(),
  communicationBoundaries: z.array(z.string()),
  brandChallenge: z.object({
    publicProblem: z.string(),
    problemPoints: z.array(z.string()),
    issueTranslation: z.string(),
    impacts: z.array(titled).length(4),
  }),
  narrativeArchitecture: z.array(
    z.object({ number: z.string(), title: z.string(), description: z.string() }),
  ),
  logoMeaning: z.array(
    z.object({
      element: z.enum(["huruf_a", "perisai", "garis_diagonal", "panah_emas"]),
      title: z.string(),
      description: z.string(),
    }),
  ),
  manifesto: z
    .object({
      title: z.string(),
      body: richText,
      signedBy: z.array(z.string()),
      publishedAt: isoDate,
      file: fileAsset.optional(),
      video: videoAsset.optional(),
    })
    .optional(),
  history: z.array(
    z.object({
      date: isoDate,
      displayYearOnly: z.boolean().optional(),
      title: z.string(),
      description: z.string(),
      image: mediaAsset.optional(),
    }),
  ),
  brandGovernance: z.array(
    z.object({
      level: z.number().int().min(1).max(4),
      role: z.string(),
      responsibility: z.string(),
    }),
  ),
  address,
  seo: seoFields.optional(),
});

export const legalDocumentSchema = baseDocument("legalDocument").extend({
  type: z.enum([
    "akta_pendirian",
    "akta_perubahan",
    "sk_kemenkumham",
    "nib",
    "sertifikat_standar",
    "npwp",
    "skt",
    "lainnya",
  ]),
  title: z.string(),
  documentNumber: z.string(),
  issuedDate: isoDate,
  issuer: z.string(),
  notary: z.object({ name: z.string(), domicile: z.string() }).optional(),
  description: z.string().optional(),
  disclosure: z.enum(["full", "redacted", "metadata_only"]),
  file: fileAsset.optional(),
  verifyUrl: z.url({ protocol: /^https$/ }).optional(),
  supersedesId: z.string().optional(),
  order: z.number().int(),
});
