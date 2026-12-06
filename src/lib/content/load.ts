import { z } from "zod";
import * as s from "@/lib/schemas";
import { organization, legalDocuments } from "@/data/organization";
import {
  contextStats,
  externalForms,
  featureCards,
  navigation,
  participationStats,
  siteSettings,
} from "@/data/site";
import { events, programs } from "@/data/programs";
import * as col from "@/data/collections";
import { mediaKit } from "@/data/media-kit";
import { checklistCriteria, checklistIndicators } from "@/data/checklist";
import { faqs } from "@/data/faq";
import { officialChannels } from "@/data/official-channels";
import { checkIntegrity } from "./integrity";

/**
 * Satu-satunya tempat yang membaca src/data (ADR-003).
 * Semua data di-parse Zod saat pertama dimuat → build gagal bila konten tidak valid.
 * Modul ini murni (tanpa server-only) agar bisa dipakai skrip validate:content.
 * Saat migrasi CMS, ganti modul ini dengan fetch ke CMS (signature getter di index.ts tetap).
 */

function parse<T extends z.ZodType>(name: string, schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`[content] Data "${name}" tidak valid:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

export function loadStore() {
  const store = {
    siteSettings: parse("siteSettings", s.siteSettingsSchema, siteSettings),
    navigation: parse("navigation", z.array(s.navItemSchema), navigation),
    featureCards: parse("featureCards", z.array(s.featureCardSchema), featureCards),
    externalForms: parse("externalForms", z.array(s.externalFormSchema), externalForms),
    contextStats: parse("contextStats", z.array(s.contextStatSchema), contextStats),
    participationStats: parse(
      "participationStats",
      z.array(s.participationStatSchema),
      participationStats,
    ),
    organization: parse("organization", s.organizationSchema, organization),
    legalDocuments: parse("legalDocuments", z.array(s.legalDocumentSchema), legalDocuments),
    programs: parse("programs", z.array(s.programSchema), programs),
    events: parse("events", z.array(s.eventSchema), events),
    people: parse("people", z.array(s.personSchema), col.people),
    boardMemberships: parse(
      "boardMemberships",
      z.array(s.boardMembershipSchema),
      col.boardMemberships,
    ),
    contents: parse("contents", z.array(s.contentSchema), col.contents),
    campaigns: parse("campaigns", z.array(s.campaignSchema), col.campaigns),
    partners: parse("partners", z.array(s.partnerSchema), col.partners),
    faqs: parse("faqs", z.array(s.faqItemSchema), faqs),
    policies: parse("policies", z.array(s.policyDocumentSchema), col.policies),
    governanceCommitments: parse(
      "governanceCommitments",
      z.array(s.governanceCommitmentSchema),
      col.governanceCommitments,
    ),
    financialReports: parse(
      "financialReports",
      z.array(s.financialReportSchema),
      col.financialReports,
    ),
    checklistIndicators: parse(
      "checklistIndicators",
      z.array(s.checklistIndicatorSchema),
      checklistIndicators,
    ),
    checklistCriteria: parse(
      "checklistCriteria",
      z.array(s.checklistCriterionSchema),
      checklistCriteria,
    ),
    mediaKit: parse("mediaKit", s.mediaKitSchema, mediaKit),
    officialChannels: parse("officialChannels", z.array(s.officialChannelSchema), officialChannels),
  };

  const report = checkIntegrity(store);
  if (report.errors.length > 0) {
    throw new Error(`[content] Integritas data gagal:\n- ${report.errors.join("\n- ")}`);
  }
  return store;
}

export type ContentStore = ReturnType<typeof loadStore>;
