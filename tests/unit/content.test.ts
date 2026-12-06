import { describe, expect, it } from "vitest";
import { loadStore } from "@/lib/content/load";
import { checkIntegrity } from "@/lib/content/integrity";
import { contentSchema, editorialReview, externalFormSchema } from "@/lib/schemas";

const TS = "2026-12-06T00:00:00+07:00";

const review = {
  reviewedBy: "Tim Komunikasi",
  reviewedAt: "2026-12-06",
  noEndorsement: true,
  noPersonalAttack: true,
  dataBacked: true,
} as const;

const baseContent = {
  id: "content-uji",
  _type: "content",
  status: "published",
  createdAt: TS,
  updatedAt: TS,
  slug: "uji",
  title: "Uji",
  themes: [],
  tags: [],
  authorIds: [],
  publishedAt: "2026-12-06",
  abstract: "Abstrak",
  language: "id",
  sources: [],
  editorialReview: review,
} as const;

describe("data src/data saat ini", () => {
  it("lolos validasi skema & integritas", () => {
    const store = loadStore();
    expect(store.programs.map((p) => p.slug)).toEqual([
      "integrity-class",
      "kaleidoskop",
      "media-lab",
    ]);
    expect(checkIntegrity(store).errors).toEqual([]);
  });

  it("tidak memuat statistik partisipasi placeholder", () => {
    expect(loadStore().participationStats).toHaveLength(0);
  });
});

describe("guardrail editorial", () => {
  it("menolak konten yang tidak lolos cek non-endorse", () => {
    expect(editorialReview.safeParse({ ...review, noEndorsement: false }).success).toBe(false);
  });

  it("Data & Insight wajib memiliki sumber", () => {
    const r = contentSchema.safeParse({
      ...baseContent,
      section: "data_insight",
      category: "fact_sheet",
    });
    expect(r.success).toBe(false);
  });

  it("profil tokoh wajib consent, bukan kandidat aktif, dan review hukum", () => {
    const r = contentSchema.safeParse({
      ...baseContent,
      section: "artikel",
      category: "profil_tokoh",
      profileSubject: { personName: "X", consent: true, notActiveElectoralCandidate: false },
    });
    expect(r.success).toBe(false);
  });

  it("kategori harus sesuai section", () => {
    const r = contentSchema.safeParse({
      ...baseContent,
      section: "artikel",
      category: "policy_brief",
    });
    expect(r.success).toBe(false);
  });
});

describe("form eksternal", () => {
  const form = { id: "newsletter", label: "x", provider: "tally", privacyNote: "x" } as const;

  it("form terbuka wajib punya url", () => {
    expect(externalFormSchema.safeParse({ ...form, isOpen: true }).success).toBe(false);
  });

  it("menolak domain di luar allowlist", () => {
    expect(
      externalFormSchema.safeParse({ ...form, isOpen: true, url: "https://evil.example.com/f" })
        .success,
    ).toBe(false);
  });

  it("menerima domain Tally", () => {
    expect(
      externalFormSchema.safeParse({ ...form, isOpen: true, url: "https://tally.so/r/abc" })
        .success,
    ).toBe(true);
  });
});

describe("integritas lintas dokumen", () => {
  it("mendeteksi referensi ID yang tidak ada & hero highlight tidak valid", () => {
    const store = loadStore();
    const broken = {
      ...store,
      programs: store.programs.map((p, i) =>
        i === 0 ? { ...p, relatedContentIds: ["content-tidak-ada"] } : p,
      ),
      siteSettings: {
        ...store.siteSettings,
        hero: { ...store.siteSettings.hero, highlight: "Tidak Ada" },
      },
    };
    const { errors } = checkIntegrity(broken);
    expect(errors.some((e) => e.includes("content-tidak-ada"))).toBe(true);
    expect(errors.some((e) => e.includes("hero.highlight"))).toBe(true);
  });

  it("memperingatkan tautan kanal resmi yang sudah lama tidak diverifikasi", () => {
    const store = loadStore();
    const { warnings } = checkIntegrity(
      {
        ...store,
        officialChannels: [
          {
            id: "kpk",
            institution: "KPK",
            channelName: "x",
            scope: "x",
            url: "https://example.go.id",
            anonymousSupported: true,
            lastVerifiedAt: "2026-01-01",
            order: 1,
          },
        ],
      },
      new Date("2026-12-06"),
    );
    expect(warnings.some((w) => w.includes("KPK"))).toBe(true);
  });
});
