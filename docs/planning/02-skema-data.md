# 02 — Desain Skema Data (TypeScript Interfaces)

> **Kontrak konten** fase 1 (tanpa CMS, `src/data/*.ts`) yang dipetakan 1:1 ke Sanity / Strapi / Payload di fase berikutnya.
> Lokasi: `src/types/*.ts` + Zod padanannya di `src/lib/schemas/*.ts`. Nilai contoh dari [00-konteks-lembaga.md](./00-konteks-lembaga.md) (v1.2).

---

## 1. Prinsip Desain Skema

1. Setiap entitas = dokumen (`id`, `_type`, `slug`, `status`, `createdAt`, `updatedAt`).
2. Relasi via **referensi ID**; value object boleh bersarang.
3. Media & file sebagai tipe aset bermetadata.
4. Rich text fase 1 = Markdown (`RichText`).
5. Enum = string literal union.
6. **Angka publik wajib bersumber & bertanggal** (`DataSource`) — guardrail "berbasis data & nilai".
7. **Guardrail editorial & approval brand di level data** (`EditorialReview`) — build gagal bila tidak terpenuhi.
8. **Copy brand tidak di-hardcode di komponen** — tagline, hero, nilai, guardrail ada di `src/data` agar mudah disesuaikan saat brand dikunci final.

---

## 2. Tipe Dasar — `src/types/common.ts`

```ts
export type ISODate = string;
export type ISODateTime = string;
export type PublishStatus = 'draft' | 'published' | 'archived';

export interface BaseDocument<TType extends string> {
  id: string;                 // "{type}-{slug}", stabil
  _type: TType;
  status: PublishStatus;
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}

export interface Sluggable { slug: string }

export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: MediaAsset;
  noIndex?: boolean;
}

export interface MediaAsset {
  src: string; alt: string; width: number; height: number;
  credit?: string; blurDataURL?: string;
}

export interface VideoAsset {
  src: string;                // /videos/video-profil-attack.mp4 (self-hosted)
  type: 'video/mp4' | 'video/webm';
  poster: MediaAsset;
  captionsVtt?: string;       // subtitle Bahasa Indonesia
  durationSec: number;
}

export interface FileAsset {
  url: string; fileName: string; mimeType: string; sizeBytes: number;
  checksumSha256?: string; pageCount?: number; language?: 'id' | 'en';
}

export type RichText = string;

export interface Address {
  street: string; village?: string; district?: string; city: string;
  province: string; postalCode: string; country: 'Indonesia';
  geo?: { lat: number; lng: number };
}

export interface SocialLink {
  platform: 'instagram' | 'tiktok' | 'youtube' | 'spotify' | 'x' | 'facebook' | 'linkedin' | 'threads';
  url: string; handle: string;
}

export interface DataSource { label: string; url?: string; asOf: ISODate }

/** Jejak approval sesuai tata kelola brand (Brand Guardian → Brand Owner) */
export interface EditorialReview {
  reviewedBy: string;          // nama/role Brand Guardian
  reviewedAt: ISODate;
  approvedBy?: string;         // Brand Owner — wajib untuk materi strategis
  noEndorsement: boolean;      // tidak mendukung/menolak tokoh/partai
  noPersonalAttack: boolean;   // fokus perilaku, sistem, budaya
  dataBacked: boolean;         // klaim bersumber
  legalReview?: boolean;       // wajib untuk profil tokoh & topik sensitif
}

export interface Paginated<T> { items: T[]; total: number; page: number; pageSize: number; totalPages: number }
```

---

## 3. Pengaturan Situs, Navigasi & Form — `src/types/site.ts`

```ts
export interface SiteSettings extends BaseDocument<'siteSettings'> {
  siteName: 'ATTACK';
  siteUrl: string;             // kandidat: https://www.attack.or.id
  signOff: string;             // "Integritas. Kepemimpinan Bersih. Indonesia Bebas Korupsi."
  brandAttributes: string[];   // ["Tegas", "Kredibel", "Berani", "Inklusif"]
  hero: {
    headline: string;          // "Integritas Dimulai dari Diri Kita"
    highlight: string;         // "Diri Kita" → diwarnai merah
    subheadline: string;       // "Wadah aktivitas edukasi publik untuk kepemimpinan bersih dan Indonesia bebas korupsi."
    primaryCta: { label: string; href: string };    // Gabung Aktivitas → /gabung
    secondaryCta: { label: string; href: string };  // Pelajari Lebih Lanjut → /tentang
  };
  defaultSeo: { metaTitle: string; metaDescription: string; ogImage: MediaAsset };
  contact: {
    email: string; mediaEmail?: string; partnershipEmail?: string;
    phone?: string; whatsapp?: string; officeHours: string; address: Address;
  };
  social: SocialLink[];
  hashtags: string[];          // ["#ATTACK", "#IntegritasUntukIndonesia"]
  quickExitUrl: string;
}

export interface NavItem {
  id: string; label: string; href: string;
  location: 'header' | 'footer' | 'both';
  order: number;
  children?: Omit<NavItem, 'location' | 'children'>[];
  isCta?: boolean; external?: boolean;
}

/** 8 kartu fitur Home & menu mobile (sesuai mockup) */
export interface FeatureCard {
  id: string;
  title: string;               // "CEK INTEGRITAS PEMIMPIN"
  description: string;         // "Cek rekam jejak dan integritas pemimpin secara mandiri."
  icon: string;                // lucide
  href: string;
  order: number;
}

export type ExternalFormId =
  | 'join-movement'            // relawan / Gabung Aktivitas
  | 'integrity-class'          // peserta kelas publik
  | 'institution-training'     // training instansi/aparatur
  | 'collaboration'            // mitra edukasi
  | 'podcast-mobile-invite'    // undang Podcast Mobile / Campus Tour
  | 'media-inquiry'            // wawancara/narasumber
  | 'partnership'              // mitra strategis/donor
  | 'newsletter';

export interface ExternalForm {
  id: ExternalFormId;
  label: string;
  url: string;                 // https://tally.so/r/…
  provider: 'tally' | 'google_forms' | 'other';
  privacyNote: string;
  isOpen: boolean;
  closesAt?: ISODate;
}

export interface ContextStat { id: string; label: string; value: string; source: DataSource; order: number }

/** Bar statistik Home — hanya ditampilkan bila riil */
export interface ParticipationStat {
  id: string;
  key: 'community' | 'programs_events' | 'articles_insights' | 'provinces' | 'class_participants' | 'checklist_users';
  label: string; value: number; suffix?: string;   // "+"
  source: DataSource; order: number;
}

export type FaqGroup = 'umum' | 'program' | 'kaleidoskop' | 'lapor' | 'media' | 'transparansi';
export interface FaqItem extends BaseDocument<'faq'> { group: FaqGroup; question: string; answer: RichText; order: number }
```

---

## 4. Brand Core & Organisasi — `src/types/organization.ts`

```ts
export interface BrandCore {
  strategicPremise: string;    // "Menyerang perilaku korupsi, bukan orang."
  identityStatement: string;   // "ATTACK adalah kumpulan Aparatur Negara …"
  positioningStatement: string;// "ATTACK adalah wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi."
  purpose: string;
  vision: string;
  missions: string[];          // 5 poin
  coreMessage: string;         // "Integritas bukan jargon, tetapi standar kepemimpinan publik."
  brandPromise: string;
  mainStrategy: string;        // "Ubah isu anti-korupsi dari wacana elit …"
  differentiation: string;     // "ATTACK tidak sekadar anti-korupsi, tetapi …"
  closingLine: string;         // "Tegas dalam nilai, jernih dalam narasi, dan nyata dalam program."
}

export type StrategicRoleKey = 'edukasi_publik' | 'standar_integritas' | 'konsolidasi_warga';

export interface Organization extends BaseDocument<'organization'> {
  legalName: string;           // "Perkumpulan Aksi Talenta Anti Korupsi"
  shortName: 'ATTACK';
  acronymExpansion: string;    // "Aksi Talenta Anti Korupsi"
  entityForm: 'perkumpulan';
  foundedDate: ISODate;
  brandCore: BrandCore;
  strategicRoles: Array<{ key: StrategicRoleKey; number: number; title: string; description: string }>;
  differentiationBoundaries: string[];      // 3 "Bukan …"
  values: Array<{ title: string; description?: string; icon: string }>;
  // Integritas · Keberanian · Independensi · Akuntabilitas · Edukasi · Kolaborasi
  personality: string[];
  approach: Array<{
    key: 'wisdom' | 'science' | 'spiritual';
    title: string; subtitle: string;       // "WISDOM" / "Kebijaksanaan"
    description: string; icon: string;
  }>;
  guardrails: Array<{ title: string; description: string }>;   // 6 guardrail non-partisan
  ruleOfEngagement: string;
  communicationBoundaries: string[];
  brandChallenge: {
    publicProblem: string;     // "Rendahnya literasi publik dalam menilai integritas pemimpin."
    problemPoints: string[];
    issueTranslation: string;  // "Korupsi berdampak pada layanan publik, …"
    impacts: Array<{ title: string; description: string }>;  // 4 dampak
  };
  narrativeArchitecture: Array<{ number: string; title: string; description: string }>;  // 4 pesan
  logoMeaning: Array<{ element: 'huruf_a' | 'perisai' | 'garis_diagonal' | 'panah_emas'; title: string; description: string }>;
  manifesto: { title: string; body: RichText; signedBy: string[]; publishedAt: ISODate; file?: FileAsset; video?: VideoAsset };
  history: Array<{ date: ISODate; displayYearOnly?: boolean; title: string; description: string; image?: MediaAsset }>;
  brandGovernance: Array<{ level: 1 | 2 | 3 | 4; role: string; responsibility: string }>;
  address: Address;
  seo?: SeoFields;
}

export type LegalDocumentType =
  | 'akta_pendirian' | 'akta_perubahan' | 'sk_kemenkumham' | 'nib'
  | 'sertifikat_standar' | 'npwp' | 'skt' | 'lainnya';

export interface LegalDocument extends BaseDocument<'legalDocument'> {
  type: LegalDocumentType;
  title: string;
  documentNumber: string;      // "1206260077888"
  issuedDate: ISODate;         // "2026-06-12"
  issuer: string;
  notary?: { name: string; domicile: string };
  description?: string;
  disclosure: 'full' | 'redacted' | 'metadata_only';
  file?: FileAsset;
  verifyUrl?: string;
  supersedesId?: string;
  order: number;
}
```

---

## 5. Orang, Pengurus & Narasumber — `src/types/people.ts`

```ts
export type BoardType = 'pembina' | 'pengawas' | 'pengurus_harian' | 'advisory_board';

export interface Person extends BaseDocument<'person'>, Sluggable {
  fullName: string;
  honorificPrefix?: string; honorificSuffix?: string;
  photo?: MediaAsset;
  shortBio: string; bio?: RichText;
  expertise?: string[];
  affiliation?: { institution: string; showPublicly: boolean };
  publicLinks?: Array<{ label: string; url: string }>;
  conflictOfInterestDisclosure?: string;
  isFounder?: boolean;
  /** Juru bicara / narasumber resmi (launch kit: daftar narasumber) */
  spokesperson?: { topics: string[]; quotes: string[] };   // kutipan juru bicara resmi
  consent: { granted: boolean; grantedAt: ISODate; scope: Array<'name' | 'photo' | 'bio' | 'affiliation' | 'quotes'> };
}

export interface BoardMembership extends BaseDocument<'boardMembership'> {
  personId: string; board: BoardType; position: string; rank: number; isChair: boolean;
  periodStart: ISODate; periodEnd?: ISODate; appointmentBasisId?: string;
}

export interface BoardMemberView { person: Person; membership: BoardMembership }
```

---

## 6. Program & Kegiatan — `src/types/program.ts`, `event.ts`

```ts
export interface Kpi { label: string; value: number; unit?: string; target?: number; source: DataSource }

export type ProgramSlug = 'integrity-class' | 'kaleidoskop' | 'media-lab';
export type AudienceKey =
  | 'pejabat_pemerintahan' | 'pelaku_politik' | 'aparatur' | 'warga_muda' | 'publik'
  | 'akademisi' | 'media' | 'komunitas_sipil' | 'tokoh_agama_masyarakat'
  | 'organisasi_kepemudaan' | 'lembaga_pendidikan' | 'pegiat_antikorupsi' | 'jejaring_profesional';

export interface Program extends BaseDocument<'program'>, Sluggable {
  slug: ProgramSlug;
  number: string;              // "01"
  title: string;               // "Integrity Class & Training" | "KALEIDOSKOP" | "Media Lab & Public Forum"
  subtitle?: string;           // "Leadership Integrity Index & Checklist"
  tagline: string;
  strategicRole: StrategicRoleKey;
  programStatus: 'active' | 'upcoming' | 'planned';
  highlight?: boolean;         // kartu merah (KALEIDOSKOP)
  icon: string;
  coverImage: MediaAsset;
  audiences: AudienceKey[];
  background: RichText;
  format: RichText;
  /** Komponen program: modul kelas / indikator / podcast, campus tour, dst. */
  components: Array<{ title: string; description: string; icon?: string; href?: string; image?: MediaAsset }>;
  outcomes: string[];
  kpis: Kpi[];
  ctas: Array<{ label: string; formId?: ExternalFormId; href?: string }>;
  relatedContentIds: string[]; // ref → Content.id
  partnerIds?: string[];
  order: number;
  seo?: SeoFields;
}

export type EventType =
  | 'kelas' | 'training' | 'podcast_keliling' | 'campus_tour' | 'diskusi_publik'
  | 'forum' | 'peluncuran' | 'media_briefing' | 'lainnya';

export interface Event extends BaseDocument<'event'>, Sluggable {
  title: string;
  type: EventType;
  programId?: string;
  campaignId?: string;
  startAt: ISODateTime; endAt?: ISODateTime;
  mode: 'offline' | 'online' | 'hybrid';
  venue?: { name: string; city: string; province: string };   // province → statistik "provinsi terjangkau"
  partnerIds?: string[];
  summary: string; body?: RichText;
  registration?: { formId: ExternalFormId; deadline?: ISODate };
  report?: { participants?: number; highlights: string[]; gallery?: MediaAsset[]; documents?: FileAsset[]; recordingUrl?: string };
  seo?: SeoFields;
}
```

---

## 7. Konten: Artikel, Data & Insight, Siaran Pers — `src/types/content.ts`

Satu koleksi `Content`; **section** menentukan route listing & detail.

```ts
export type ContentSection = 'artikel' | 'data_insight' | 'siaran_pers';

export type ContentCategory =
  // section: artikel
  | 'edukasi' | 'opini' | 'explainer' | 'panduan_praktis' | 'profil_tokoh'
  // section: data_insight
  | 'riset' | 'policy_brief' | 'fact_sheet' | 'infografis' | 'kaleidoskop_integritas' | 'laporan'
  // section: siaran_pers
  | 'siaran_pers'
  // lintas
  | 'podcast';                 // episode: tautan eksternal

/** Tema = pilar diferensiasi + arsitektur narasi publik */
export type ContentTheme =
  | 'wisdom' | 'science' | 'spiritual'
  | 'korupsi_merusak_masa_depan' | 'integritas_menyelamatkan_layanan'
  | 'warga_berhak_menuntut' | 'populer_belum_tentu_berintegritas';

export interface Content extends BaseDocument<'content'>, Sluggable {
  section: ContentSection;
  category: ContentCategory;
  title: string; subtitle?: string;
  themes: ContentTheme[];
  tags: string[];
  authorIds: string[]; externalAuthors?: string[];
  publishedAt: ISODate;
  abstract: string;
  body?: RichText;
  keyFindings?: Array<{ value: string; label: string; source: DataSource }>;   // data_insight
  coverImage?: MediaAsset;
  file?: FileAsset;            // PDF
  dataset?: FileAsset;         // CSV (Data & Insight)
  externalUrl?: string;        // podcast episode (YouTube/Spotify)
  readingTime?: number;
  relatedProgramIds?: string[]; relatedContentIds?: string[]; campaignIds?: string[];
  featured?: boolean;
  language: 'id' | 'en';
  license?: 'CC-BY-4.0' | 'CC-BY-NC-4.0' | 'all-rights-reserved';
  citation?: string;
  sources: DataSource[];       // wajib untuk data_insight & topik faktual
  /** Profil tokoh: subjek tidak sedang menjadi peserta pemilu/pilkada */
  profileSubject?: { personName: string; consent: boolean; notActiveElectoralCandidate: boolean };
  sponsoredBy?: string;        // label konten kolaborasi (independensi)
  editorialReview: EditorialReview;
  seo?: SeoFields;
}

export interface ContentQuery {
  section: ContentSection;
  category?: ContentCategory; theme?: ContentTheme; year?: number; tag?: string;
  q?: string; sort?: 'newest' | 'oldest' | 'title'; page?: number; pageSize?: number;
}

export type ContentSummary = Pick<Content,
  'id' | 'slug' | 'section' | 'category' | 'title' | 'themes' | 'tags' | 'publishedAt' | 'abstract' | 'coverImage' | 'readingTime'
> & { hasFile: boolean };

export interface ContentSearchDoc {
  id: string; slug: string; section: ContentSection; category: ContentCategory;
  title: string; abstract: string; themes: ContentTheme[]; tags: string[]; year: number; authors: string[];
}
```

---

## 8. Kampanye — `src/types/campaign.ts` *(baru v1.2)*

```ts
export interface Campaign extends BaseDocument<'campaign'>, Sluggable {
  title: string;               // "Integritas Dimulai dari Diri Kita"
  headline: string;            // teks poster (kapital)
  highlight?: string;          // kata yang diwarnai merah
  summary: string;
  periodStart: ISODate;
  periodEnd?: ISODate;         // aktif/selesai dihitung saat build
  keyVisual: MediaAsset;
  keyMessages: string[];       // dari messaging bank
  actions: string[];           // "5 hal yang bisa kita lakukan hari ini"
  hashtags: string[];
  assets: Array<{ label: string; format: 'feed' | 'carousel' | 'story' | 'reels_cover' | 'poster' | 'quote_card'; preview: MediaAsset; file: FileAsset }>;
  socialLinks?: SocialLink[];  // postingan kampanye di akun resmi (tautan, bukan embed)
  relatedContentIds?: string[]; eventIds?: string[];
  cta: { label: string; formId?: ExternalFormId; href?: string };
  editorialReview: EditorialReview;   // kampanye = materi strategis → approvedBy wajib
  seo?: SeoFields;
}
```

---

## 9. Cek Integritas Pemimpin & Rujukan Lapor — `src/types/tools.ts`

```ts
/** Indikator KALEIDOSKOP — data-driven karena set final belum dikunci */
export interface ChecklistIndicator {
  id: string;
  key: string;                 // default: 'rekam_jejak' | 'janji' | 'perilaku' | 'komitmen'
  title: string; description: string; icon: string; order: number;
}

export interface ChecklistCriterion {
  id: string;
  indicatorId: string;         // ref → ChecklistIndicator.id
  question: string;            // "Apakah LHKPN-nya dilaporkan tepat waktu dan dapat diakses publik?"
  guidance: string;            // cara memeriksa mandiri
  referenceUrl?: string;       // sumber resmi (e-LHKPN, KPU, putusan)
  order: number;
}

export interface OfficialChannel {
  id: string;
  institution: string;         // "Komisi Pemberantasan Korupsi (KPK)"
  channelName: string;
  scope: string;
  url: string;
  otherContacts?: string[];
  anonymousSupported: boolean;
  lastVerifiedAt: ISODate;     // peringatan build bila > 90 hari
  order: number;
}
```

---

## 10. Tata Kelola, Keuangan, Mitra — `src/types/governance.ts`

```ts
export type PolicyType =
  | 'kode_etik' | 'non_partisan_independensi' | 'pedoman_kolaborasi' | 'sop_pernyataan_publik'
  | 'konflik_kepentingan' | 'anti_gratifikasi' | 'penerimaan_dana' | 'privasi_data' | 'policy_statement';

export interface PolicyDocument extends BaseDocument<'policyDocument'>, Sluggable {
  type: PolicyType; title: string; summary: string;
  effectiveDate: ISODate; version: string; file?: FileAsset; body?: RichText;
  publicVersion: boolean;      // SOP internal bisa hanya ringkasan publik
}

export interface GovernanceCommitment {
  id: string; title: string; description: string;
  status: 'done' | 'in_progress' | 'planned';
  targetDate?: ISODate; evidenceUrl?: string; order: number;
}

export type AuditStatus = 'audited' | 'unaudited' | 'in_audit';
export type AuditOpinion = 'wtp' | 'wdp' | 'tw' | 'tmp';
export type FundingSourceType =
  | 'iuran_anggota' | 'donasi_individu' | 'donasi_korporasi' | 'hibah_domestik'
  | 'hibah_internasional' | 'sponsorship' | 'program_berbayar' | 'lainnya';

export interface FinancialLineItem { label: string; amountIDR: number; sourceType?: FundingSourceType; programId?: string }

export interface FinancialReport extends BaseDocument<'financialReport'>, Sluggable {
  fiscalYear: number; periodStart: ISODate; periodEnd: ISODate; title: string;
  auditStatus: AuditStatus; auditor?: { firmName: string; licenseNumber?: string }; auditOpinion?: AuditOpinion;
  summary: { totalIncomeIDR: number; totalExpenseIDR: number; netAssetsEndIDR?: number;
             income: FinancialLineItem[]; expense: FinancialLineItem[]; programExpenseRatio?: number };
  file: FileAsset; notes?: RichText; publishedAt: ISODate;
}

export interface Partner extends BaseDocument<'partner'>, Sluggable {
  name: string;
  kind: 'akademisi' | 'lembaga_pendidikan' | 'media' | 'komunitas_sipil' | 'organisasi_kepemudaan'
      | 'tokoh_agama_masyarakat' | 'jejaring_profesional' | 'donor' | 'sponsor' | 'pemerintah';
  logo: MediaAsset; url?: string;
  logoUsageApproved: boolean;  // izin + sesuai alur approval brand
  activeFrom?: number; activeTo?: number; order: number;
}
```

---

## 11. Media Kit — `src/types/press.ts`

```ts
export interface MediaKit {
  boilerplate: string;
  logos: Array<{ label: string; variant: 'full-color' | 'white' | 'dark' | 'mono-black' | 'mono-white';
                 lockup: 'horizontal' | 'stacked' | 'symbol'; svg: FileAsset; png: FileAsset; preview: MediaAsset }>;
  logoRulesSummary: string[];  // clear space, min 120px, larangan
  colorPalette: Array<{ name: string; hex: string; meaning: string; ratio: number }>;
  factSheet: FileAsset; onePager?: FileAsset; companyProfile?: FileAsset;
  profileVideo?: VideoAsset;
  officialPhotos: Array<{ caption: string; image: MediaAsset; file: FileAsset }>;
  spokespersonIds: string[];   // ref → Person (spokesperson)
  mediaContact: { name?: string; email: string; phone?: string };
  mediaFaqIds: string[];
}
```

---

## 12. Diagram Relasi

```mermaid
erDiagram
    Person ||--o{ BoardMembership : "memegang"
    Program ||--o{ Event : "menyelenggarakan"
    Campaign ||--o{ Event : "aktivasi"
    Program }o--o{ Content : "terkait"
    Campaign }o--o{ Content : "terkait"
    Person }o--o{ Content : "menulis"
    ChecklistIndicator ||--|{ ChecklistCriterion : "berisi"
    Program }o--o{ ExternalForm : "CTA"
    Event }o--o| ExternalForm : "registrasi"
    Partner }o--o{ Program : "mendukung"
    Partner }o--o{ Event : "mitra"
    FinancialReport ||--|{ FinancialLineItem : "berisi"
```

---

## 13. Validasi & Integritas Data (Build-Time)

`src/lib/content/integrity.ts` + Zod, dijalankan di `npm run validate:content`, CI, dan stage build Docker:
- Referensi ID valid & `published`; slug unik per tipe; file/aset ada di `/public`; `alt` terisi.
- Consent: `Person` tampil hanya bila `consent.granted`; afiliasi & kutipan sesuai `scope`.
- `Content` section `data_insight` wajib `sources.length > 0`; kategori `profil_tokoh` wajib `profileSubject.consent && notActiveElectoralCandidate` dan `editorialReview.legalReview`.
- `Campaign`, siaran pers, manifesto (materi strategis) wajib `editorialReview.approvedBy`.
- Semua `editorialReview` wajib `noEndorsement && noPersonalAttack && dataBacked === true`.
- `ParticipationStat` & `Kpi` wajib `source.asOf`; build **gagal** bila ada stat bernilai sama dengan placeholder mockup tanpa sumber.
- `ExternalForm.url` HTTPS + domain penyedia di allowlist.
- `OfficialChannel.lastVerifiedAt` > 90 hari → peringatan.
- `ChecklistCriterion.indicatorId` valid; setiap indikator ≥ 3 pertanyaan.

---

## 14. Mapping Migrasi ke Headless CMS

| Tipe lokal | Sanity | Strapi v5 | Payload 3 |
|---|---|---|---|
| `SiteSettings`, `Organization` (+`BrandCore`), `MediaKit` | singleton | Single Type | Global |
| `NavItem`, `FeatureCard`, `ExternalForm` | array di settings | Component (repeatable) | array di Global |
| `LegalDocument`, `PolicyDocument`, `FinancialReport` | document + file | Collection + Media | Collection + upload |
| `Person`, `BoardMembership` | document + reference | Collection + relation | Collection + relationship |
| `Program`, `Event`, `Campaign` | document + reference | Collection + relation | Collection + relationship |
| `Content` | document (field `section`) | Collection | Collection (+ drafts/versions) |
| `ChecklistIndicator`, `ChecklistCriterion`, `OfficialChannel`, `FaqItem`, `Partner` | document | Collection | Collection |
| `MediaAsset`/`FileAsset`/`VideoAsset` | image/file asset | Media Library | upload collection |
| `RichText` | Portable Text | Blocks | Lexical |
| `EditorialReview` | workflow plugin | Review Workflows (Brand Guardian → Brand Owner) | access control + custom field |

Langkah migrasi: schema CMS → script import (ID lama sebagai external id) → ganti `src/lib/content` → webhook revalidation → hapus `src/data`. Pada fase ini alur approval brand menjadi workflow CMS nyata.

---

## 15. Dihapus dari v1.1
- `PledgeSignatory` & `pledge.ts` (ADR-009, backlog).
- `ProgramPillar` 5 area → diganti `strategicRoles` (3 peran) di `Organization`.
- `Publication` → digantikan `Content` dengan `section`.
- `ChecklistDimension` tetap 4 dimensi → diganti `ChecklistIndicator` data-driven.
