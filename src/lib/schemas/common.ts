import { z } from "zod";

/** Skema dasar — docs/planning/02-skema-data.md §2 */

export const isoDate = z.iso.date();
export const isoDateTime = z.iso.datetime({ offset: true });

export const publishStatus = z.enum(["draft", "published", "archived"]);

/** Field dasar semua dokumen (padanan _id/_type/_createdAt/_updatedAt di CMS) */
export const baseDocument = <T extends string>(type: T) =>
  z.object({
    /** ID stabil "{type}-{slug}". Tidak boleh berubah setelah publish. */
    id: z.string().min(3),
    _type: z.literal(type),
    status: publishStatus,
    createdAt: isoDateTime,
    updatedAt: isoDateTime,
  });

export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug harus kebab-case huruf kecil");

/** Path lokal di /public atau URL https */
export const assetPath = z
  .string()
  .refine((v) => v.startsWith("/") || v.startsWith("https://"), "harus path /public atau https://");

export const mediaAsset = z.object({
  src: assetPath,
  /** Wajib. String kosong hanya untuk gambar dekoratif. */
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  credit: z.string().optional(),
  blurDataURL: z.string().optional(),
});

export const fileAsset = z.object({
  url: assetPath,
  fileName: z.string(),
  mimeType: z.string(),
  sizeBytes: z.number().int().positive(),
  checksumSha256: z.string().optional(),
  pageCount: z.number().int().positive().optional(),
  language: z.enum(["id", "en"]).optional(),
});

export const videoAsset = z.object({
  src: assetPath,
  type: z.enum(["video/mp4", "video/webm"]),
  poster: mediaAsset,
  captionsVtt: assetPath.optional(),
  durationSec: z.number().positive(),
  /** Tanggal video pertama kali dipublikasikan — wajib untuk JSON-LD VideoObject */
  uploadDate: isoDate,
});

/** Markdown (fase 1) — dikonversi ke Portable Text / Lexical saat migrasi CMS */
export const richText = z.string();

export const address = z.object({
  street: z.string(),
  village: z.string().optional(),
  district: z.string().optional(),
  city: z.string(),
  province: z.string(),
  postalCode: z.string().regex(/^\d{5}$/),
  country: z.literal("Indonesia"),
  geo: z.object({ lat: z.number(), lng: z.number() }).optional(),
});

export const socialLink = z.object({
  platform: z.enum([
    "instagram",
    "tiktok",
    "youtube",
    "spotify",
    "x",
    "facebook",
    "linkedin",
    "threads",
  ]),
  url: z.url({ protocol: /^https$/ }),
  handle: z.string(),
});

/** Atribusi data — wajib untuk setiap angka publik (guardrail "berbasis data & nilai") */
export const dataSource = z.object({
  label: z.string().min(3),
  url: z.url({ protocol: /^https$/ }).optional(),
  asOf: isoDate,
});

/** Jejak approval sesuai tata kelola brand (Brand Guardian → Brand Owner) */
export const editorialReview = z.object({
  reviewedBy: z.string().min(2),
  reviewedAt: isoDate,
  /** Brand Owner — wajib untuk materi strategis */
  approvedBy: z.string().optional(),
  noEndorsement: z.literal(true, { error: "konten wajib lolos cek tidak-endorse" }),
  noPersonalAttack: z.literal(true, { error: "konten wajib lolos cek tidak-serangan-personal" }),
  dataBacked: z.literal(true, { error: "konten wajib berbasis data" }),
  legalReview: z.boolean().optional(),
});

export const seoFields = z.object({
  metaTitle: z.string().max(60).optional(),
  metaDescription: z.string().max(160).optional(),
  ogImage: mediaAsset.optional(),
  noIndex: z.boolean().optional(),
});
