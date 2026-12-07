# 04 — Design System & Panduan UI/UX

> Diturunkan dari **Brand Identity Visual ATTACK** (resmi) dan Brand Strategy (FGD). Karakter: **Tegas. Kredibel. Berani. Inklusif.** — visual menyampaikan **keberanian dan kredibilitas, bukan kemarahan atau kebencian**. Modern, kontras, kuat, tidak intimidatif.

---

## 1. Palet Warna (Resmi)

### 1.1 Warna brand
| Token | Nama | Hex | Makna | Rasio |
|---|---|---|---|---|
| `--color-navy` | **Navy Gelap** | `#0A1426` | Ketegasan & kredibilitas | **55%** |
| `--color-white` | **Putih** | `#FFFFFF` | Transparansi & kebersihan | **20%** |
| `--color-red` | **Merah** | `#E3121B` | Keberanian & urgensi | **15%** |
| `--color-gold` | **Emas** | `#F5B400` | Optimisme & arah perubahan | **10%** |

### 1.2 Turunan (untuk UI — dibuat dari warna resmi, bukan warna baru)
| Token | Hex | Penggunaan |
|---|---|---|
| `--color-navy-900` | `#060D1A` | Latar paling gelap (footer bawah, gradien hero) |
| `--color-navy-800` | `#0F1C33` | Card di atas navy |
| `--color-navy-700` | `#14213A` | Border/surface sekunder di area gelap |
| `--color-red-700` | `#B80E16` | Hover/active tombol merah; teks merah kecil di latar putih bila butuh kontras lebih |
| `--color-gold-600` | `#D69E00` | Hover elemen emas |
| `--neutral-50` | `#F8F9FB` | Latar section terang selang-seling (deck memakai abu sangat muda). *Des 2026: dari `#F5F7FA` agar teks merah resmi di atasnya lulus AA (4.56:1)* |
| `--neutral-200` | `#E1E6EE` | Border di area terang |
| `--neutral-500` | `#5C6A80` | Teks sekunder di area terang (5.5:1 di putih, 5.1:1 di `neutral-50`). *Des 2026: dari `#6B7A90` (gagal AA, hasil audit axe)* |
| `--neutral-300` | `#A7B3C6` | Teks sekunder di area gelap |

Status (UI saja): success `#15803D` · warning `#B45309` · info `#1D4ED8` · error `#B91C1C` (dibedakan dari merah brand).

### 1.3 Kontras (dihitung, WCAG 2.2)
| Pasangan | Rasio | Penggunaan yang diizinkan |
|---|---|---|
| Putih di Navy `#0A1426` | **18.4:1** | Semua teks |
| Emas di Navy | **10.0:1** | Semua teks (eyebrow, angka, highlight) |
| Navy di Emas | **10.0:1** | Teks tombol/badge emas |
| Putih di Merah `#E3121B` | **4.81:1** | Teks tombol (AA ✓) — gunakan bobot ≥ 600 |
| Merah di Putih | **4.81:1** | Teks merah di latar terang (AA ✓) |
| Merah di `neutral-50` | **4.56:1** | Teks merah di section abu (AA ✓); di latar bersemu merah (`red/5`) pakai `red-700` |
| Merah di Navy | **3.83:1** | ⚠️ Hanya teks besar (≥ 24px / 19px bold) & ikon — mis. kata "DIRI KITA" di hero |
| Emas di Putih | **1.84:1** | ❌ **Dilarang untuk teks** — emas di area terang hanya untuk garis/ikon dekoratif besar |
| Putih di Merah-700 `#B80E16` | 6.75:1 | Hover state |

### 1.4 Aturan penggunaan
- **Navy dominan (≈55%)** — sesuai brand identity, situs berkarakter gelap: header, hero, kartu fitur, band, footer berlatar navy.
- **Putih (≈20%)** — section konten panjang & data (artikel, data & insight, legalitas, tabel) berlatar putih/`neutral-50` demi keterbacaan, seperti slide terang di deck Strategy.
- **Merah (≈15%)** — *aksen untuk penekanan*: CTA utama "Gabung Aktivitas", kata kunci di headline, kartu sorotan (mis. KALEIDOSKOP), garis diagonal. Maksimal **1 tombol merah per viewport**.
- **Emas (≈10%)** — *aksen strategis*: eyebrow/label section, nomor, angka statistik, ikon, panah ke atas, lingkaran nomor.
- Pola **merah–emas bergantian** untuk urutan (nilai, langkah) dan garis aksen di bawah judul.
- Informasi tidak hanya lewat warna.

### 1.5 Tema
- Default: komposisi navy-dominan + section putih (bukan dua tema terpisah).
- Tidak ada toggle dark/light di fase 1 (brand sudah navy-dominan); hormati `prefers-contrast: more` dengan border lebih tegas.

### 1.6 Implementasi token
`src/app/globals.css` → `@theme { --color-navy: #0A1426; --color-red: #E3121B; --color-gold: #F5B400; … }` → utility `bg-navy`, `text-gold`, `bg-red`. Variabel shadcn dipetakan: `--background` (navy/putih per `Section tone`), `--primary: red`, `--accent: gold`, `--ring: gold`.

---

## 2. Logo

| Aturan | Implementasi web |
|---|---|
| Versi | Komponen `<Logo variant="full-color" \| "white" \| "dark" \| "mono-white" \| "mono-black" lockup="horizontal" \| "stacked" \| "symbol">` — **selalu dari file SVG resmi**, tidak pernah diketik ulang dengan font |
| Pemilihan versi | Latar navy → full color · latar gelap lain/foto → putih · latar terang → versi gelap · favicon/app icon → simbol |
| Lockup | Header & footer: **horizontal** (utama). Ruang sempit (mobile menu, OG kecil): stacked/simbol |
| Clear space | Padding minimum = tinggi huruf "A" logotype → diterapkan sebagai padding bawaan komponen |
| Ukuran minimum | **Lebar ≥ 120px** (digital); komponen menolak prop `width < 120` (dev warning) |
| Dilarang | Ubah warna, putar, stretch, glow/shadow, latar ramai, memisah logogram–wordmark tidak proporsional, kontras rendah → tidak ada CSS filter/transform pada `<Logo>` |
| Media kit | File logo resmi tersedia di `/media` untuk diunduh, beserta ringkasan aturan |

---

## 3. Tipografi

Sistem 3 level dari Brand Identity: **Headline** (judul utama & pernyataan kunci), **Subheadline** (subjudul, highlight, penekanan), **Body** (paragraf & konten informatif). Karakter: tegas, modern, mudah dibaca, kontras tinggi, kuat secara editorial.

> ⚠️ Deck tidak menyebutkan nama font. Usulan sementara di bawah dipilih karena paling mendekati tampilan deck; **ganti dengan font resmi** begitu dikonfirmasi.

| Level | Usulan sementara | Gaya |
|---|---|---|
| Headline | **Montserrat** 800 (atau font resmi) — geometris, senada wordmark | **KAPITAL**, tracking rapat (-0.01em), contoh: "INTEGRITAS DIMULAI DARI DIRI KITA" |
| Subheadline | **Plus Jakarta Sans** 700 | Sentence case: "Integritas Publik" |
| Body | **Inter** 400/500 | `tabular-nums` untuk angka & tabel |
| Mono (utilitas) | JetBrains Mono 500 | Nomor dokumen legal, teks draf laporan |

- Wordmark "ATTACK" (huruf A tanpa palang) adalah **logo**, bukan font.
- Dimuat via `next/font` (self-hosted), `display: 'swap'`, subset `latin`.

### Skala tipe
| Token | Mobile → Desktop | LH | Penggunaan |
|---|---|---|---|
| `display` | 38 → 68px | 1.0 | Hero (kapital) |
| `h1` | 30 → 48px | 1.1 | Judul halaman (kapital atau title case) |
| `h2` | 24 → 36px | 1.15 | Judul section ("Program Pembuktian Kredibilitas") |
| `h3` | 18 → 22px | 1.3 | Judul kartu (kapital pada kartu fitur) |
| `eyebrow` | 12 → 13px | 1.4 | Emas/merah, kapital, tracking 0.12em — pola deck "01 / FGD SYNTHESIS" |
| `quote` | 22 → 34px | 1.3 | Core message, kutipan |
| `body-lg` | 18px | 1.7 | Lead, manifesto |
| `body` | 16px | 1.7 | Umum |
| `small` | 14px | 1.5 | Meta, `SourceNote` |

---

## 4. Graphic Language & Layout

### 4.1 Elemen grafis resmi → implementasi
| Elemen | Makna | Implementasi web |
|---|---|---|
| **Garis diagonal** | Gerak, kecepatan, perubahan | SVG `<DiagonalStripes>` merah-emas di hero & band; `clip-path` diagonal pada pemisah section |
| **Panah ke atas** | Progres, aspirasi, perbaikan | `<KvArrow>` — file resmi `VEKTOR KV` (WebP) di hero & band CTA |
| **Shield outline** | Perlindungan, integritas | Ikon & watermark tipis (opacity 5%) di latar navy |
| **Warning sign / tanda seru** | Urgensi, perhatian terhadap isu | Ikon di "Mengapa sekarang", kartu dampak korupsi, alert — **hemat**, bukan dekorasi |
| **Data point dots** | Data, fakta, insight | Pola titik (merah/emas/abu) di sudut section via CSS `radial-gradient`; motif di Data & Insight |
| **Grid editorial** | Struktur rapi & mudah dipahami | Grid 12 kolom, kartu modular, nomor besar "01–06" |
| **Siluet kota/institusi** | Konteks tata kelola publik | Ilustrasi SVG ringan di hero (bukan foto berat) |
| **Garis vertikal merah-emas** | Penanda brand (tepi kiri slide Strategy) | Aksen 4px di kiri `PageHeader` |

### 4.2 Prinsip desain (resmi)
Kontras tinggi · aksen merah untuk penekanan · emas untuk aksen strategis · **ruang lega (white space)** · layout modular. Prinsip website (mockup): mudah dibaca & informatif · kredibel & terpercaya · terstruktur & intuitif · modern & konsisten · partisipatif & menggerakkan.

### 4.3 Layout
| Aspek | Ketentuan |
|---|---|
| Container | max-width 1200px, padding 16 / 24 / 32px |
| Grid | 4 / 8 / 12 kolom, gutter 24px |
| Spacing antar section | 64px mobile / 112px desktop |
| Radius | `md 8px` (tombol — sudut tegas seperti mockup), `lg 12px` (kartu) |
| Kartu di area gelap | Latar `navy-800`, border 1px `white/10`, ikon garis emas/merah dalam lingkaran, hover: border emas |
| Kartu di area terang | Putih, border `neutral-200`, aksen garis tepi kiri merah/emas (pola slide "Batasan Reputasi") |
| Imagery | Foto dokumenter kegiatan nyata (kelas, forum, podcast mobile) dengan overlay navy 50–70%; **mockup/foto ilustratif di deck tidak dipakai** sebagai foto asli |

---

## 5. Hierarki Komponen

```
Level 0  Design Tokens        warna resmi, font, radius, spacing, motif SVG
   │
Level 1  Primitives (shadcn)  Button · Badge · Card · Input · Textarea · Select · Checkbox · RadioGroup
   │                          Tabs · ToggleGroup · Accordion · Dialog · Sheet · Tooltip · Alert · Progress
   │                          Table · Breadcrumb · Pagination · Separator · Skeleton · NavigationMenu
   │
Level 2  Brand & shared       Logo · KvArrow · DotPattern · IconCircle · Eyebrow
   │                          Section(tone) · PageHeader · Prose · Quote · SourceNote · ExternalLink · JsonLd
   │
Level 3  Feature components   FeatureCard · ProgramCard · PersonCard · LegalDocumentTable · ExternalFormButton
   │                          ContentExplorer (artikel & data-insight) · ContentCard · DataPointCard
   │                          IntegrityChecklist · CampaignAssetGrid · HashtagCopy · EventCard
   │                          GovernanceChecklist · PolicyCard · MediaKitGrid · OfficialChannelCard
   │                          FiveWOneHGuide · ReportDraftBuilder · ProfileVideo
   │
Level 4  Sections             Hero · FeatureCardGrid · ImpactStatsBar · CoreMessageBand · WhyNow
   │                          ProofPrograms · Approach · ActiveCampaign · UpcomingEvents · LatestContent
   │
Level 5  Layout               SiteHeader · MobileNav · SiteFooter · JoinCtaBand · QuickExitButton
   │
Level 6  Pages
```

### Varian kunci
| Komponen | Varian |
|---|---|
| `Button` | **`primary`** (merah, teks putih bold, ikon ↗ — "Gabung Aktivitas") · `outline-light` (garis putih di navy — "Pelajari Lebih Lanjut") · `outline-dark` · `gold` (emas, teks navy) · `ghost` · `link` (emas di navy: "Selengkapnya →") |
| `Section` | `tone="navy"` · `tone="light"` · `tone="red"` (band sorotan singkat) |
| `Card` | `navy` · `light` · `highlight-red` (KALEIDOSKOP, core message) · `accent-left` (garis tepi merah/emas) |
| `Badge` | `status-active/upcoming/planned/done` · `category` · `differentiation` (navy/merah/emas untuk "Bukan …") |

State wajib: default · hover · focus-visible (ring 2px emas di navy, ring navy di terang) · active · disabled · loading · error.

---

## 6. Penempatan CTA

| Lokasi | CTA |
|---|---|
| Header | **Gabung Aktivitas ↗** (merah, kanan) |
| Hero | Gabung Aktivitas (merah) + Pelajari Lebih Lanjut (outline) |
| Kartu fitur | "Selengkapnya →" (link emas) |
| Halaman program | CTA program (sticky bottom di mobile) |
| Cek Integritas Pemimpin | "Mulai Cek" + setelah selesai: "Ikut Integrity Class" / "Gabung Aktivitas" |
| Kampanye | Unduh materi + Gabung Aktivitas |
| JoinCtaBand (sebelum footer) | Gabung Aktivitas — tidak tampil di `/lapor/*` |
| "Lapor Penyalahgunaan" | Kartu fitur di Home, menu mobile, footer, Kontak — **bukan** tombol merah di header |

---

## 7. Tone of Voice & Microcopy

**Tegas tanpa kasar · Kritis tanpa bising · Edukatif tanpa menggurui · Berani tanpa kehilangan kredibilitas · Populer tanpa kehilangan bobot.**

| Lakukan | Hindari |
|---|---|
| "Korupsi berdampak pada layanan publik, pembangunan, ekonomi, dan kepercayaan warga." | "Para koruptor bejat!" |
| "Populer belum tentu berintegritas." | Menyindir tokoh/partai tertentu |
| "Data bicara. Kita jernihkan." + sumber | Klaim tanpa data |
| "Begini cara membaca rekam jejak pemimpin." | "Masyarakat harus sadar!" |
| Headline kapital pendek & padat (gaya poster kampanye) | Tanda seru beruntun, huruf kapital di paragraf |

- Hubungkan korupsi dengan **kualitas hidup warga** (arsitektur narasi publik).
- Gunakan "dugaan" untuk perkara belum berkekuatan hukum tetap.
- Nama program memakai nama resmi (Integrity Class & Training, KALEIDOSKOP, Media Lab & Public Forum).
- Microcopy `/lapor`: menenangkan & jelas soal peran ATTACK.
- Format: "12 Juni 2026", "Rp1,2 miliar".

---

## 8. Guardrail Editorial & Alur Approval

Ditegakkan lewat `editorialReview` di skema (dokumen 02) dan checklist PR konten. Mengikuti **6 guardrail non-partisan** + tata kelola brand:

- [ ] **Tidak endorse** — tidak mendukung/menolak tokoh, partai, kandidat (perhatian khusus masa pemilu/pilkada & netralitas ASN).
- [ ] **Tidak serangan personal** — yang dibahas perilaku, sistem, budaya korupsi.
- [ ] **Berbasis data & nilai** — setiap klaim bersumber.
- [ ] **Independensi pendanaan** — konten bersponsor/kolaborasi diberi label jelas; logo mitra hanya dengan izin.
- [ ] **Pedoman kolaborasi** — konten mitra dalam koridor edukasi publik.
- [ ] **SOP pernyataan publik** — siaran pers & respons isu memakai messaging bank.
- [ ] Tidak menyiratkan ATTACK melakukan penegakan hukum/investigasi.

**Alur approval konten website** (mengikuti tata kelola brand): Brief (PIC) → Draft/desain → **Review Brand Guardian (Tim Komunikasi)** → **Approval** (Brand Owner untuk materi strategis: manifesto, siaran pers, kampanye, profil tokoh) → Publish (merge PR) → Audit berkala. Di fase tanpa CMS, approval dicatat pada field `editorialReview` + persetujuan PR.

---

## 9. Panduan UX

- **Aksesibilitas (WCAG 2.2 AA):** `lang="id"`, landmark, satu `h1`, skip link, focus ring jelas, target sentuh ≥ 44px, alt text, chart dengan tabel alternatif, video dengan subtitle.
- **Motion:** 150–250ms; satu animasi khas — panah merah-emas "meluncur naik" sekali di hero (≤ 800ms); `prefers-reduced-motion` mematikan semua animasi. Tanpa autoplay/carousel/marquee (logo mitra statis).
- **Keluar Cepat** di `/lapor/*`: pojok kanan atas, warna netral, `location.replace()`, shortcut `Esc` ×2.
- **Performa:** hero berbasis SVG/CSS; `next/image` AVIF/WebP; video profil `preload="none"`; First Load JS < 90 KB gzip.

---

## 10. Deliverable Desain
- [ ] Terima file logo SVG resmi semua versi & lockup + **nama font resmi**.
- [ ] Ekstrak/terima aset grafis: panah, garis diagonal, siluet kota, pola titik (SVG).
- [ ] Hi-fi Home berdasarkan mockup Brand Identity (desktop + mobile) → approval Brand Owner.
- [ ] Hi-fi: Program detail, Artikel/Data & Insight, Cek Integritas Pemimpin, Kampanye, Lapor.
- [ ] Template OG image (navy + panah + judul kapital).
- [ ] `/_styleguide` (development only).
