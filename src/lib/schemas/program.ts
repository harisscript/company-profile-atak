import { z } from "zod";
import {
  baseDocument,
  dataSource,
  fileAsset,
  isoDate,
  isoDateTime,
  mediaAsset,
  richText,
  seoFields,
  slug,
} from "./common";
import { strategicRoleKey } from "./organization";
import { externalFormId } from "./site";

/** docs/planning/02-skema-data.md §5–6 */

export const boardType = z.enum(["pembina", "pengawas", "pengurus_harian", "advisory_board"]);

export const personSchema = baseDocument("person").extend({
  slug,
  fullName: z.string(),
  honorificPrefix: z.string().optional(),
  honorificSuffix: z.string().optional(),
  photo: mediaAsset.optional(),
  shortBio: z.string(),
  bio: richText.optional(),
  expertise: z.array(z.string()).optional(),
  affiliation: z.object({ institution: z.string(), showPublicly: z.boolean() }).optional(),
  publicLinks: z
    .array(z.object({ label: z.string(), url: z.url({ protocol: /^https$/ }) }))
    .optional(),
  conflictOfInterestDisclosure: z.string().optional(),
  isFounder: z.boolean().optional(),
  spokesperson: z.object({ topics: z.array(z.string()), quotes: z.array(z.string()) }).optional(),
  consent: z.object({
    granted: z.boolean(),
    grantedAt: isoDate,
    scope: z.array(z.enum(["name", "photo", "bio", "affiliation", "quotes"])),
  }),
});

export const boardMembershipSchema = baseDocument("boardMembership").extend({
  personId: z.string(),
  board: boardType,
  position: z.string(),
  rank: z.number().int(),
  isChair: z.boolean(),
  periodStart: isoDate,
  periodEnd: isoDate.optional(),
  appointmentBasisId: z.string().optional(),
});

export const kpiSchema = z.object({
  label: z.string(),
  value: z.number(),
  unit: z.string().optional(),
  target: z.number().optional(),
  source: dataSource,
});

export const programSlug = z.enum(["integrity-class", "kaleidoskop", "media-lab"]);

export const audienceKey = z.enum([
  "pejabat_pemerintahan",
  "pelaku_politik",
  "aparatur",
  "warga_muda",
  "publik",
  "akademisi",
  "media",
  "komunitas_sipil",
  "tokoh_agama_masyarakat",
  "organisasi_kepemudaan",
  "lembaga_pendidikan",
  "pegiat_antikorupsi",
  "jejaring_profesional",
]);

export const programSchema = baseDocument("program").extend({
  slug: programSlug,
  number: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  tagline: z.string(),
  strategicRole: strategicRoleKey,
  programStatus: z.enum(["active", "upcoming", "planned"]),
  highlight: z.boolean().optional(),
  icon: z.string(),
  coverImage: mediaAsset.optional(),
  audiences: z.array(audienceKey).min(1),
  background: richText,
  format: richText,
  components: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      icon: z.string().optional(),
      href: z.string().optional(),
      image: mediaAsset.optional(),
    }),
  ),
  outcomes: z.array(z.string()),
  kpis: z.array(kpiSchema),
  ctas: z.array(
    z.object({ label: z.string(), formId: externalFormId.optional(), href: z.string().optional() }),
  ),
  relatedContentIds: z.array(z.string()),
  partnerIds: z.array(z.string()).optional(),
  order: z.number().int(),
  seo: seoFields.optional(),
});

export const eventSchema = baseDocument("event").extend({
  slug,
  title: z.string(),
  type: z.enum([
    "kelas",
    "training",
    "podcast_keliling",
    "campus_tour",
    "diskusi_publik",
    "forum",
    "peluncuran",
    "media_briefing",
    "lainnya",
  ]),
  programId: z.string().optional(),
  campaignId: z.string().optional(),
  startAt: isoDateTime,
  endAt: isoDateTime.optional(),
  mode: z.enum(["offline", "online", "hybrid"]),
  venue: z.object({ name: z.string(), city: z.string(), province: z.string() }).optional(),
  partnerIds: z.array(z.string()).optional(),
  summary: z.string(),
  body: richText.optional(),
  registration: z.object({ formId: externalFormId, deadline: isoDate.optional() }).optional(),
  report: z
    .object({
      participants: z.number().int().nonnegative().optional(),
      highlights: z.array(z.string()),
      gallery: z.array(mediaAsset).optional(),
      documents: z.array(fileAsset).optional(),
      recordingUrl: z.url({ protocol: /^https$/ }).optional(),
    })
    .optional(),
  seo: seoFields.optional(),
});
