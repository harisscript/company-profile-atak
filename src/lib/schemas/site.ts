import { z } from "zod";
import {
  address,
  baseDocument,
  dataSource,
  fileAsset,
  isoDate,
  mediaAsset,
  richText,
  socialLink,
} from "./common";

/** docs/planning/02-skema-data.md §3 */

const ctaLink = z.object({ label: z.string(), href: z.string().startsWith("/") });

/**
 * Donasi sukarela via QRIS statis (tampil di /gabung#donasi). Hanya gambar + teks verifikasi:
 * tanpa payment gateway, form, atau data donatur. Isi QR dicocokkan dengan merchantName & nmid
 * oleh tests/unit/qris.test.ts agar gambar tidak bisa tertukar diam-diam.
 */
export const donationSchema = z
  .object({
    /** "preparing" → tampil empty state (mis. menunggu izin/konfirmasi) */
    status: z.enum(["active", "preparing"]),
    merchantName: z.string().min(1),
    /** National Merchant ID QRIS */
    nmid: z.string().regex(/^ID\d{10,15}$/),
    issuer: z.string().min(1),
    purpose: z.string().min(1),
    qris: mediaAsset.optional(),
    download: fileAsset.optional(),
  })
  .refine((d) => d.status !== "active" || (d.qris && d.download), {
    message: "donasi aktif wajib punya gambar & berkas unduhan QRIS",
  });

export const siteSettingsSchema = baseDocument("siteSettings").extend({
  siteName: z.literal("ATTACK"),
  siteUrl: z.url({ protocol: /^https?$/ }),
  signOff: z.string(),
  brandAttributes: z.array(z.string()).min(1),
  hero: z.object({
    headline: z.string(),
    /** Bagian headline yang diwarnai merah — harus substring dari headline */
    highlight: z.string(),
    subheadline: z.string(),
    primaryCta: ctaLink,
    secondaryCta: ctaLink,
  }),
  defaultSeo: z.object({
    metaTitle: z.string(),
    metaDescription: z.string().max(160),
    ogImage: mediaAsset.optional(),
  }),
  contact: z.object({
    email: z.email().optional(),
    mediaEmail: z.email().optional(),
    partnershipEmail: z.email().optional(),
    phone: z.string().optional(),
    officeHours: z.string(),
    address,
  }),
  social: z.array(socialLink),
  hashtags: z.array(z.string().startsWith("#")),
  quickExitUrl: z.url({ protocol: /^https$/ }),
  donation: donationSchema,
});

export const navItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  href: z.string(),
  location: z.enum(["header", "footer", "both"]),
  order: z.number().int(),
  isCta: z.boolean().optional(),
  external: z.boolean().optional(),
  children: z
    .array(
      z.object({ id: z.string(), label: z.string(), href: z.string(), order: z.number().int() }),
    )
    .optional(),
});

/** 8 kartu fitur Home & menu mobile (sesuai mockup Brand Identity) */
export const featureCardSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
  href: z.string().startsWith("/"),
  order: z.number().int(),
});

export const externalFormIds = [
  "join-movement",
  "integrity-class",
  "institution-training",
  "collaboration",
  "podcast-mobile-invite",
  "media-inquiry",
  "partnership",
  "newsletter",
] as const;
export const externalFormId = z.enum(externalFormIds);

/** Domain penyedia form yang diizinkan (dokumen 05 §1) */
export const FORM_PROVIDER_HOSTS = ["tally.so", "docs.google.com", "forms.gle"] as const;

export const externalFormSchema = z
  .object({
    id: externalFormId,
    label: z.string(),
    /** Kosong selama form belum dibuat → tombol tampil "segera dibuka" */
    url: z.url({ protocol: /^https$/ }).optional(),
    provider: z.enum(["tally", "google_forms", "other"]),
    privacyNote: z.string(),
    isOpen: z.boolean(),
    closesAt: isoDate.optional(),
  })
  .refine((f) => !f.isOpen || f.url, { message: "form yang dibuka wajib punya url" })
  .refine(
    (f) => !f.url || FORM_PROVIDER_HOSTS.some((h) => new URL(f.url as string).hostname.endsWith(h)),
    { message: "domain penyedia form tidak ada di allowlist" },
  );

export const contextStatSchema = z.object({
  id: z.string(),
  label: z.string(),
  value: z.string(),
  source: dataSource,
  order: z.number().int(),
});

export const participationStatSchema = z.object({
  id: z.string(),
  key: z.enum([
    "community",
    "programs_events",
    "articles_insights",
    "provinces",
    "class_participants",
    "checklist_users",
  ]),
  label: z.string(),
  value: z.number().int().nonnegative(),
  suffix: z.string().optional(),
  source: dataSource,
  order: z.number().int(),
});

export const faqGroup = z.enum([
  "umum",
  "program",
  "kaleidoskop",
  "lapor",
  "media",
  "transparansi",
]);

export const faqItemSchema = baseDocument("faq").extend({
  group: faqGroup,
  question: z.string(),
  answer: richText,
  order: z.number().int(),
});
