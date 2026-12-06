/**
 * Tipe domain ATTACK — diturunkan dari skema Zod (src/lib/schemas) agar tipe & validasi
 * tidak pernah berbeda. Kontrak lengkap: docs/planning/02-skema-data.md.
 */
import type { z } from "zod";
import type * as s from "@/lib/schemas";

// common
export type ISODate = z.infer<typeof s.isoDate>;
export type MediaAsset = z.infer<typeof s.mediaAsset>;
export type FileAsset = z.infer<typeof s.fileAsset>;
export type VideoAsset = z.infer<typeof s.videoAsset>;
export type Address = z.infer<typeof s.address>;
export type SocialLink = z.infer<typeof s.socialLink>;
export type DataSource = z.infer<typeof s.dataSource>;
export type EditorialReview = z.infer<typeof s.editorialReview>;
export type SeoFields = z.infer<typeof s.seoFields>;

// site
export type SiteSettings = z.infer<typeof s.siteSettingsSchema>;
export type Donation = z.infer<typeof s.donationSchema>;
export type NavItem = z.infer<typeof s.navItemSchema>;
export type FeatureCard = z.infer<typeof s.featureCardSchema>;
export type ExternalFormId = z.infer<typeof s.externalFormId>;
export type ExternalForm = z.infer<typeof s.externalFormSchema>;
export type ContextStat = z.infer<typeof s.contextStatSchema>;
export type ParticipationStat = z.infer<typeof s.participationStatSchema>;
export type FaqGroup = z.infer<typeof s.faqGroup>;
export type FaqItem = z.infer<typeof s.faqItemSchema>;

// organization
export type BrandCore = z.infer<typeof s.brandCoreSchema>;
export type StrategicRoleKey = z.infer<typeof s.strategicRoleKey>;
export type Organization = z.infer<typeof s.organizationSchema>;
export type LegalDocument = z.infer<typeof s.legalDocumentSchema>;

// people & program
export type BoardType = z.infer<typeof s.boardType>;
export type Person = z.infer<typeof s.personSchema>;
export type BoardMembership = z.infer<typeof s.boardMembershipSchema>;
export type BoardMemberView = { person: Person; membership: BoardMembership };
export type Kpi = z.infer<typeof s.kpiSchema>;
export type ProgramSlug = z.infer<typeof s.programSlug>;
export type AudienceKey = z.infer<typeof s.audienceKey>;
export type Program = z.infer<typeof s.programSchema>;
export type Event = z.infer<typeof s.eventSchema>;

// content & campaign
export type ContentSection = z.infer<typeof s.contentSection>;
export type ContentCategory = z.infer<typeof s.contentCategory>;
export type ContentTheme = z.infer<typeof s.contentTheme>;
export type Content = z.infer<typeof s.contentSchema>;
export type Campaign = z.infer<typeof s.campaignSchema>;
export type ContentSummary = Pick<
  Content,
  | "id"
  | "slug"
  | "section"
  | "category"
  | "title"
  | "themes"
  | "tags"
  | "publishedAt"
  | "abstract"
  | "coverImage"
  | "readingTime"
> & { hasFile: boolean };
export type ContentQuery = {
  section: ContentSection;
  category?: ContentCategory;
  theme?: ContentTheme;
  year?: number;
  tag?: string;
  sort?: "newest" | "oldest" | "title";
  page?: number;
  pageSize?: number;
};
export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

// tools & governance
export type ChecklistIndicator = z.infer<typeof s.checklistIndicatorSchema>;
export type ChecklistCriterion = z.infer<typeof s.checklistCriterionSchema>;
export type OfficialChannel = z.infer<typeof s.officialChannelSchema>;
export type PolicyDocument = z.infer<typeof s.policyDocumentSchema>;
export type GovernanceCommitment = z.infer<typeof s.governanceCommitmentSchema>;
export type FinancialReport = z.infer<typeof s.financialReportSchema>;
export type Partner = z.infer<typeof s.partnerSchema>;
export type MediaKit = z.infer<typeof s.mediaKitSchema>;
