# 01 — Arsitektur Folder & Struktur File

> Memisahkan **presentasi** (`app`, `components`), **konten** (`data`), dan **akses data** (`lib/content`) agar migrasi ke headless CMS tidak menyentuh komponen. Route mengikuti IA v1.2 (dokumen 03, ADR-008).

---

## 1. Gambaran Lapisan

```
┌──────────────────────────────────────────────────────────────┐
│ src/app            Routing, layout, metadata, page composition │
├──────────────────────────────────────────────────────────────┤
│ src/components     sections → features → brand/shared → ui    │
├──────────────────────────────────────────────────────────────┤
│ src/lib/content    Repository layer (async getters)  ◄── titik swap CMS
├──────────────────────────────────────────────────────────────┤
│ src/lib/schemas    Zod · src/types  Interfaces                │
├──────────────────────────────────────────────────────────────┤
│ src/data           Konten lokal (.ts) — fase 1, tanpa CMS     │
│ public/            Aset brand resmi, gambar, PDF, video       │
└──────────────────────────────────────────────────────────────┘
```

Arah import hanya ke bawah: `app` → `components`, `lib`, `types` · `components` → `ui`, `brand`, `lib/utils`, `types` (tidak ke `src/data`) · `lib/content` → `data`, `schemas`, `types` · `data` → `types`.

---

## 2. Pohon Lengkap

```
company-profile-atak/
├── docs/
│   ├── planning/                    # Blueprint ini
│   └── referensi/                   # NIB, Standar Materi, Branding Framework, Brand Strategy, Brand Identity
├── public/
│   ├── brand/                       # FILE RESMI dari Brand Guardian — tidak diedit
│   │   ├── logo-horizontal-full-color.svg   # di latar navy
│   │   ├── logo-horizontal-white.svg        # di latar gelap
│   │   ├── logo-horizontal-dark.svg         # di latar terang
│   │   ├── logo-stacked-*.svg
│   │   ├── logo-symbol-*.svg                # favicon / app icon
│   │   ├── logo-mono-black.svg / logo-mono-white.svg
│   │   └── graphics/                        # panah, garis diagonal, siluet kota, pola titik (SVG)
│   ├── images/
│   │   ├── og/  people/  programs/  events/  campaigns/  content/  partners/  misc/
│   ├── videos/
│   │   └── video-profil-attack.{mp4,webm} + .vtt + poster   # self-hosted
│   ├── documents/
│   │   ├── legal/                   # nib-1206260077888.pdf, akta, sk-ahu
│   │   ├── governance/              # kode-etik, kebijakan-non-partisan, pedoman-kolaborasi, …
│   │   ├── reports/                 # laporan keuangan (mulai TB 2026)
│   │   ├── content/                 # policy brief, fact sheet, riset, kaleidoskop-integritas (PDF/CSV)
│   │   ├── campaigns/               # poster, carousel, story resmi per kampanye
│   │   └── press/                   # media-kit-attack.zip, fact-sheet, company-profile, one-pager
│   └── .well-known/security.txt
│
├── src/
│   ├── app/
│   │   ├── api/health/route.ts      # Healthcheck Docker
│   │   ├── globals.css                      # (tidak ada app/layout.tsx — 2 root layout di route group)
│   │   ├── sitemap.ts · robots.ts · manifest.ts · icon.svg · apple-icon.png · opengraph-image.tsx
│   │   │
│   │   ├── global-not-found.tsx             # 404 global (wajib karena ada 2 root layout — ADR-010)
│   │   ├── (site)/
│   │   │   ├── layout.tsx                       # ROOT layout #1: <html>, SiteHeader, SiteFooter, JoinCtaBand, Analytics
│   │   │   ├── page.tsx                         # /  Home (hero + 8 kartu fitur)
│   │   │   ├── tentang/
│   │   │   │   ├── page.tsx                     # /tentang
│   │   │   │   ├── manifesto/page.tsx
│   │   │   │   ├── struktur/page.tsx
│   │   │   │   └── legalitas/page.tsx
│   │   │   ├── transparansi/page.tsx            # (dropdown Tentang)
│   │   │   ├── program/
│   │   │   │   ├── page.tsx                     # /program — 3 program pembuktian
│   │   │   │   └── [slug]/{page,opengraph-image}.tsx   # integrity-class · kaleidoskop · media-lab
│   │   │   ├── kegiatan/{page.tsx, [slug]/page.tsx}
│   │   │   ├── artikel/{page.tsx, [slug]/{page,opengraph-image}.tsx}
│   │   │   ├── data-insight/{page.tsx, [slug]/{page,opengraph-image}.tsx}
│   │   │   ├── cek-integritas-pemimpin/page.tsx # KALEIDOSKOP checklist (client feature)
│   │   │   ├── kampanye/{page.tsx, [slug]/{page,opengraph-image}.tsx}
│   │   │   ├── media/
│   │   │   │   ├── page.tsx                     # Media & Publikasi (press kit)
│   │   │   │   └── siaran-pers/[slug]/page.tsx
│   │   │   ├── gabung/page.tsx                  # target "Gabung Gerakan"
│   │   │   ├── kontak/page.tsx
│   │   │   └── kebijakan-privasi/page.tsx
│   │   │
│   │   └── (secure)/
│   │       └── lapor/                           # "Lapor Penyalahgunaan" — panduan & rujukan
│   │           ├── (layout ada di (secure)/layout.tsx = ROOT layout #2: header ringkas + Keluar Cepat, tanpa analytics)
│   │           ├── page.tsx
│   │           ├── keamanan-digital/page.tsx
│   │           └── latihan/page.tsx             # penyusun draf laporan (client-only, noindex)
│   │
│   ├── components/
│   │   ├── ui/                      # GENERATED shadcn
│   │   ├── brand/                   # Logo, DiagonalStripes, RisingArrow, DotPattern, ShieldWatermark, IconCircle, Eyebrow
│   │   ├── layout/                  # site-header, mobile-nav, site-footer, skip-link, join-cta-band, quick-exit-button
│   │   ├── sections/                # hero, feature-card-grid, impact-stats-bar, core-message-band, why-now,
│   │   │                            # proof-programs, approach, active-campaign, upcoming-events, latest-content, partner-logos
│   │   ├── features/
│   │   │   ├── organisasi/          # person-card, person-dialog, org-chart, spokesperson-list
│   │   │   ├── legalitas/           # legal-document-table
│   │   │   ├── program/             # program-card, program-components, kpi-list, external-form-button
│   │   │   ├── kegiatan/            # event-card, event-list
│   │   │   ├── konten/              # content-explorer (client), content-card, data-point-card, filter-bar, search-input
│   │   │   ├── cek-integritas/      # integrity-checklist (client), indicator-card, result-summary
│   │   │   ├── kampanye/            # campaign-card, campaign-asset-grid, hashtag-copy
│   │   │   ├── transparansi/        # governance-checklist, policy-card, financial-report-table
│   │   │   ├── media/               # media-kit-grid, logo-download, profile-video, media-faq
│   │   │   └── lapor/               # official-channel-card, decision-tree, five-w-one-h-guide, security-tips, report-draft-builder (client)
│   │   └── shared/                  # section, page-header, breadcrumbs, prose, quote, source-note, external-link, empty-state, json-ld, date-display, file-size
│   │
│   ├── data/                        # KONTEN FASE 1 — hanya diimport oleh lib/content
│   │   ├── site.ts                  # SiteSettings (hero, sign-off, hashtags)
│   │   ├── navigation.ts            # NavItem[] + FeatureCard[] (8 kartu)
│   │   ├── organization.ts          # Organization + BrandCore (dari dokumen 00)
│   │   ├── legal.ts
│   │   ├── people.ts · board-memberships.ts
│   │   ├── programs.ts              # 3 program pembuktian
│   │   ├── events.ts
│   │   ├── content/                 # dipecah per section agar mudah dikelola
│   │   │   ├── artikel.ts · data-insight.ts · siaran-pers.ts
│   │   ├── campaigns.ts
│   │   ├── checklist.ts             # ChecklistIndicator[] + ChecklistCriterion[]
│   │   ├── official-channels.ts
│   │   ├── governance.ts · financial-reports.ts · partners.ts
│   │   ├── media-kit.ts
│   │   ├── forms.ts                 # ExternalForm[] terpusat
│   │   ├── stats.ts                 # ContextStat[] + ParticipationStat[]
│   │   └── faq.ts
│   │
│   ├── lib/
│   │   ├── content/                 # REPOSITORY LAYER (lihat §3)
│   │   ├── schemas/                 # Zod
│   │   ├── seo.ts · jsonld.ts · format.ts · constants.ts · utils.ts
│   │   └── report-draft.ts          # pure function penyusun teks 5W+1H
│   │
│   ├── types/                       # common, site, organization, people, program, event, content, campaign, tools, governance, press
│   └── proxy.ts                     # Next 16: nonce CSP untuk /lapor/*
│
├── tests/{e2e,unit}/
├── docker/ · Dockerfile · .dockerignore · compose{,.dev,.prod}.yaml     # dokumen 07
├── next.config.ts                   # headers, redirects, output:'standalone'
├── components.json · tsconfig.json · eslint.config.mjs · .prettierrc · .env.example · package.json
```

---

## 3. Repository Layer — Kontrak Fungsi

```ts
// Signature saja — implementasi berganti saat migrasi CMS
getSiteSettings(): Promise<SiteSettings>
getNavigation(location: 'header' | 'footer'): Promise<NavItem[]>
getFeatureCards(): Promise<FeatureCard[]>
getOrganization(): Promise<Organization>
getLegalDocuments(): Promise<LegalDocument[]>
getBoard(board: BoardType): Promise<BoardMemberView[]>
getSpokespersons(): Promise<Person[]>
getPrograms(): Promise<Program[]>
getProgramBySlug(slug: ProgramSlug): Promise<Program | null>
getEvents(opts?: { when?: 'upcoming' | 'past'; programId?: string; campaignId?: string }): Promise<Event[]>
getEventBySlug(slug: string): Promise<Event | null>
getContent(q: ContentQuery): Promise<Paginated<ContentSummary>>
getContentBySlug(section: ContentSection, slug: string): Promise<Content | null>
getContentSearchIndex(section: ContentSection): Promise<ContentSearchDoc[]>
getCampaigns(opts?: { active?: boolean }): Promise<Campaign[]>
getCampaignBySlug(slug: string): Promise<Campaign | null>
getChecklist(): Promise<{ indicators: ChecklistIndicator[]; criteria: ChecklistCriterion[] }>
getOfficialChannels(): Promise<OfficialChannel[]>
getGovernance(): Promise<{ policies: PolicyDocument[]; commitments: GovernanceCommitment[] }>
getFinancialReports(): Promise<FinancialReport[]>
getMediaKit(): Promise<MediaKit>
getForm(id: ExternalFormId): Promise<ExternalForm>
getPartners(): Promise<Partner[]>
getFaq(group: FaqGroup): Promise<FaqItem[]>
getContextStats(): Promise<ContextStat[]>
getParticipationStats(): Promise<ParticipationStat[]>   // hanya stat dengan sumber valid
```

Semua `async`, filter `published` di layer ini, dibungkus `React.cache()`.

---

## 4. Keputusan Struktur

- **Route group `(secure)/lapor`** — **root layout terpisah** (ADR-010) tanpa analytics, nonce CSP, Keluar Cepat. Karena root layout berbeda, navigasi masuk/keluar `/lapor` selalu full page load.
- **Repository layer**: `lib/content/load.ts` (parse Zod + integritas, murni) → `store.ts` (cache, `server-only`) → `index.ts` (getter publik). Tipe di `src/types` diturunkan dari skema Zod (`z.infer`).
- **`components/brand/`** (baru) — satu-satunya tempat aset & aturan visual brand (logo, motif). Mencegah logo dipakai tanpa aturan clear space/ukuran minimum.
- **`public/brand/`** hanya berisi **file resmi** dari Brand Guardian (sesuai aturan "gunakan aset resmi, dilarang memodifikasi logo").
- **Satu koleksi konten, banyak section** — `Content.section` memetakan ke `/artikel`, `/data-insight`, `/media/siaran-pers`; `ContentExplorer` dipakai ulang dengan preset berbeda.
- **Redirect kampanye** di `next.config.ts`: `/gabung-gerakan`, `/cek`, `/kelas`, `/manifesto`, `/cara-melapor`, `/publikasi`.

---

## 5. Konvensi Kode

| Aspek | Konvensi |
|---|---|
| Nama file | `kebab-case.tsx` |
| Komponen | `PascalCase`, named export (kecuali `page`/`layout`) |
| Server vs Client | Server default; `"use client"` untuk: menu mobile, content explorer, integrity checklist, report draft builder, dialog, tombol salin/hashtag, quick exit, video player kontrol |
| Path alias | `@/components`, `@/lib`, `@/types`, `@/data` (dibatasi ESLint) |
| Styling | Tailwind + `cn()` + `cva`; **dilarang** hex warna literal di komponen — wajib token brand |
| Teks UI | Bahasa Indonesia sesuai tone of voice; nama program resmi |
| Tanggal / mata uang | ISO 8601 → `Intl` `id-ID`; integer Rupiah |
| Commit | Conventional Commits |
