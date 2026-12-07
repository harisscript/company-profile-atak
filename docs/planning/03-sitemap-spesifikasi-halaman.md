# 03 — Sitemap & Spesifikasi Halaman

> Arsitektur informasi **mengikuti mockup website di Brand Identity (hal. 18)** — ADR-008. Narasi & copy mengacu pada [00-konteks-lembaga.md](./00-konteks-lembaga.md); tone & guardrail pada dokumen 04 §7–8.
> Setiap halaman berisi: tujuan, section, komponen, data, interaksi, rendering, edge case, dan acceptance criteria (AC).

---

## 1. Sitemap

```mermaid
flowchart TD
    H["/ Home"]
    H --> T["/tentang"]
    T --> TM["/tentang/manifesto"]
    T --> TS["/tentang/struktur"]
    T --> TL["/tentang/legalitas"]
    T --> TR["/transparansi"]
    H --> P["/program"]
    P --> PD["/program/[slug]<br/>integrity-class · kaleidoskop · media-lab"]
    P --> K["/kegiatan"]
    K --> KD["/kegiatan/[slug]"]
    H --> A["/artikel"]
    A --> AD["/artikel/[slug]"]
    H --> D["/data-insight"]
    D --> DD["/data-insight/[slug]"]
    H --> CK["/cek-integritas-pemimpin"]
    H --> KM["/kampanye"]
    KM --> KMD["/kampanye/[slug]"]
    H --> M["/media"]
    M --> MS["/media/siaran-pers/[slug]"]
    H --> L["/lapor"]
    L --> LK["/lapor/keamanan-digital"]
    L --> LL["/lapor/latihan"]
    H --> G["/gabung"]
    H --> KT["/kontak"]
    H --> KP["/kebijakan-privasi"]

    style G fill:#E3121B,color:#fff
    style L fill:#0A1426,color:#fff
    style LK fill:#0A1426,color:#fff
    style LL fill:#0A1426,color:#fff
```

### Navigasi

**Header (sesuai mockup):** Logo (lockup horizontal) · Home · Tentang ▾ · Program ▾ · Artikel · Data & Insight · Kampanye · Kontak · **[Gabung Aktivitas ↗]** (tombol merah)

| Dropdown  | Isi                                                                                             |
| --------- | ----------------------------------------------------------------------------------------------- |
| Tentang ▾ | Tentang ATTACK · Manifesto · Struktur Organisasi · Legalitas · Transparansi · Media & Publikasi |
| Program ▾ | Semua Program · Integrity Class & Training · KALEIDOSKOP · Media Lab & Public Forum · Kegiatan  |

**Mobile (sesuai mockup):** hamburger → daftar 8 item berikon (Tentang ATTACK, Program & Kegiatan, Artikel/Insight, Cek Integritas Pemimpin, Lapor Penyalahgunaan, Kampanye Publik, Media & Publikasi, Kontak/Gabung Aktivitas) + tombol Gabung Aktivitas.

**Footer:** logo + sign-off _"Integritas. Kepemimpinan Bersih. Indonesia Bebas Korupsi."_ · alamat & NIB · kolom Tentang (Profil, Manifesto, Struktur, Legalitas, Transparansi) · kolom Konten (Artikel, Data & Insight, Kampanye, Media) · kolom Aksi (Cek Integritas Pemimpin, Lapor Penyalahgunaan, Gabung Aktivitas, Newsletter) · sosial (Instagram, TikTok, YouTube) · Kebijakan Privasi · "Tegas. Kredibel. Berani. Inklusif."

**Redirect kampanye:** `/gabung-aktivitas` → `/gabung` (tautan lama `/gabung-gerakan` → `/gabung`, permanen) · `/cek` → `/cek-integritas-pemimpin` · `/kelas` → `/program/integrity-class` · `/manifesto` → `/tentang/manifesto` · `/cara-melapor` → `/lapor` · `/publikasi` → `/data-insight` (kompatibilitas tautan lama).

### Rendering

| Route                                                                      | Rendering                                                          |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Semua halaman konten                                                       | **SSG**                                                            |
| `[slug]` (program, kegiatan, artikel, data-insight, kampanye, siaran pers) | SSG + `generateStaticParams`, `dynamicParams = false`              |
| `/artikel`, `/data-insight`, `/kegiatan`                                   | SSG; filter/search client via `useSearchParams` dalam `<Suspense>` |
| `/lapor/*`                                                                 | **Dynamic** (nonce CSP), `Cache-Control: no-store`                 |

Rebuild terjadwal harian (CI cron) agar status kegiatan & kampanye (aktif/selesai) akurat.

---

## 2. Home — `/`

**Tujuan:** Mengikuti mockup — dalam 5 detik pengunjung tahu siapa ATTACK, apa yang diperjuangkan, dan 8 jalur untuk terlibat.

| #   | Section                      | Komponen          | Data                              | Catatan                                                                                                                                                                                                                                                                                                                                                                                           |
| --- | ---------------------------- | ----------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Hero**                     | `Hero`            | `SiteSettings.hero`               | Latar navy `#0A1426` + siluet kota + panah merah-emas diagonal. H1: **"Integritas Dimulai dari _Diri Kita_"** ("Diri Kita" merah). Sub: "Wadah aktivitas edukasi publik untuk kepemimpinan bersih dan Indonesia bebas korupsi." CTA: **Gabung Aktivitas ↗** (merah) + **Pelajari Lebih Lanjut ↗** (outline putih → `/tentang`). _(Copy dapat ditukar dengan core message bila diputuskan — dokumen 00 §10)_ |
| 2   | **8 kartu fitur**            | `FeatureCardGrid` | `navigation.ts` (featureCards)    | Grid 4×2 desktop / 1 kolom berikon di mobile: Tentang ATTACK · Program & Kegiatan · Artikel/Insight · **Cek Integritas Pemimpin** · **Lapor Penyalahgunaan** · Kampanye Publik · Media & Publikasi · Kontak/Gabung Aktivitas. Tiap kartu: ikon garis dalam lingkaran, judul kapital, 1–2 kalimat, link "Selengkapnya →"                                                                             |
| 3   | **Bar statistik**            | `ImpactStatsBar`  | `ParticipationStat[]`             | 4 angka (komunitas aktif, program & kegiatan, artikel & insight, provinsi terjangkau) **hanya bila data riil tersedia**, masing-masing bersumber & bertanggal. Angka mockup (100K+, 250+, 1.200+, 34) **tidak boleh** dipakai. Bila belum ada data → section diganti `CoreMessageBand`                                                                                                            |
| 4   | Core message band            | `CoreMessageBand` | `brandCore.coreMessage`           | Band navy: **"INTEGRITAS BUKAN JARGON, TETAPI STANDAR KEPEMIMPINAN PUBLIK"**                                                                                                                                                                                                                                                                                                                      |
| 5   | Mengapa sekarang             | `WhyNow`          | `brandChallenge`, `ContextStat[]` | Public problem → ATTACK frame → 4 dampak (layanan publik buruk, anggaran bocor, kesempatan kerja terbatas, kepercayaan turun) + CPI 34/100 dengan `SourceNote`                                                                                                                                                                                                                                    |
| 6   | 3 program pembuktian         | `ProofPrograms`   | `getPrograms()`                   | Integrity Class & Training · **KALEIDOSKOP** (kartu merah, highlight) · Media Lab & Public Forum                                                                                                                                                                                                                                                                                                  |
| 7   | Wisdom · Science · Spirit | `Approach`        | `approach`                        | 3 kartu (putih–navy–putih seperti deck)                                                                                                                                                                                                                                                                                                                                                           |
| 8   | Kampanye aktif               | `ActiveCampaign`  | `getCampaigns({ active: true })`  | Key visual + headline + CTA; disembunyikan bila tidak ada                                                                                                                                                                                                                                                                                                                                         |
| 9   | Kegiatan mendatang           | `UpcomingEvents`  | `getEvents({ when: 'upcoming' })` | Maks 3                                                                                                                                                                                                                                                                                                                                                                                            |
| 10  | Artikel & insight terbaru    | `LatestContent`   | `getArticles` + `getInsights`     | 3 kartu campuran                                                                                                                                                                                                                                                                                                                                                                                  |
| 11  | Mitra                        | `PartnerLogos`    | `getPartners()`                   | Hanya yang disetujui; sembunyikan bila kosong                                                                                                                                                                                                                                                                                                                                                     |
| 12  | CTA penutup                  | `JoinCtaBand`     | `primaryCta`                      | "Tegas dalam nilai, jernih dalam narasi, nyata dalam program." + Gabung Aktivitas                                                                                                                                                                                                                                                                                                                   |

**AC:**

- [ ] Hero, CTA Gabung Aktivitas, dan minimal 4 kartu fitur terlihat tanpa scroll di 1440px; hero + CTA di 360px.
- [ ] Tidak ada angka tanpa sumber & tanggal; tidak ada angka placeholder.
- [ ] Logo tidak lebih kecil dari 120px lebar.
- [ ] LCP < 2.0s (hero memakai SVG/CSS, bukan foto besar).

---

## 3. Tentang

### 3.1 `/tentang` — Tentang ATTACK

| #   | Section                                                                                                                                        | Data                |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| 1   | PageHeader + strategic premise "Menyerang perilaku korupsi, bukan orang."                                                                      | `brandCore`         |
| 2   | Pernyataan identitas (blockquote navy)                                                                                                         | `identityStatement` |
| 3   | Positioning statement + **3 peran**: Edukasi Publik · Standar Integritas · Konsolidasi Warga                                                   | `positioning.roles` |
| 4   | **Batas diferensiasi**: 3 badge (navy/merah/emas): Bukan lembaga penegak hukum · Bukan lembaga investigasi kasus · Bukan alat kampanye politik | `positioning.isNot` |
| 5   | Purpose · Vision · Mission (5 poin) · Brand Promise                                                                                            | `brandCore`         |
| 6   | **Nilai inti (6)**: Integritas · Keberanian · Independensi · Akuntabilitas · Edukasi · Kolaborasi                                              | `values`            |
| 7   | Diferensiasi: Wisdom · Science · Spirit                                                                                                     | `approach`          |
| 8   | **Komitmen non-partisan** (6 guardrail + rule of engagement)                                                                                   | `guardrails`        |
| 9   | Makna logo (A, perisai, garis diagonal merah, panah emas)                                                                                      | `logoMeaning`       |
| 10  | Perjalanan (pendirian, NIB Juni 2026, peluncuran)                                                                                              | `history`           |
| 11  | Navigasi: Manifesto · Struktur · Legalitas · Transparansi                                                                                      | —                   |

### 3.2 `/tentang/manifesto`

Manifesto pendiri (tipografi editorial, max 68ch, ≥ 18px), penanda tangan, founder bio, **video profil** (self-hosted, poster, `preload="none"`, subtitle `.vtt`), unduh PDF, CTA Gabung Aktivitas. OG image khusus.

### 3.3 `/tentang/struktur`

Tier: Dewan Pembina → Dewan Pengawas → Pengurus Harian → Advisory Board. `PersonCard` + `PersonDialog`; afiliasi instansi ASN hanya bila disetujui; tanpa kontak pribadi. Bagian **Juru Bicara & Narasumber** (daftar narasumber dari launch kit) dengan bidang keahlian.

### 3.4 `/tentang/legalitas`

Kartu NIB (1206260077888, 12 Juni 2026, OSS, KBLI 82302) + SK Kemenkumham (bila ada) dengan tombol Verifikasi ↗; tabel dokumen dengan unduh/disclosure (`full`/`redacted`/`metadata_only`).

### 3.5 `/transparansi` — Governance Proof

| #   | Section                                                                                                                                                                                                            | Data                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| 1   | Pernyataan komitmen                                                                                                                                                                                                | statis                        |
| 2   | Checklist komitmen tata kelola (selesai/berjalan/direncanakan, bertanggal)                                                                                                                                         | `GovernanceCommitment[]`      |
| 3   | Kebijakan: Kode Etik · **Kebijakan Non-Partisan & Independensi** · **Pedoman Kolaborasi** · **SOP Pernyataan Publik** (ringkasan publik) · Konflik Kepentingan · Anti-Gratifikasi · Penerimaan Dana · Privasi Data | `PolicyDocument[]`            |
| 4   | **Independensi pendanaan**: prinsip penerimaan dana (tidak terikat kepentingan elektoral), daftar mitra/sponsor yang disetujui                                                                                     | `PolicyDocument`, `Partner[]` |
| 5   | Laporan keuangan — empty state bertanggal target ("Laporan tahun buku 2026 dipublikasikan paling lambat …")                                                                                                        | `FinancialReport[]`           |
| 6   | Tata kelola brand ringkas (siapa yang menyetujui materi resmi)                                                                                                                                                     | `brandGovernance`             |

---

## 4. Program

### 4.1 `/program`

- Intro: "ATTACK harus terlihat bekerja, bukan hanya berbicara."
- **3 kartu program** (layout deck: navy – merah – navy): Integrity Class & Training · KALEIDOSKOP · Media Lab & Public Forum, dengan peran strategis, status, CTA.
- Kegiatan terbaru (link `/kegiatan`).
- CTA "Hadirkan program di instansi/kampus/komunitas Anda" → `/gabung`.

### 4.2 `/program/[slug]` — template

Header (judul, tagline, peran strategis, status, cover) · CTA partisipasi (`ExternalFormButton`, sticky mobile) · Latar & tujuan · Format & sasaran (audiens) · Kurikulum/komponen · Hasil & KPI bertanggal · Kegiatan terkait · Konten terkait (artikel/insight) · Mitra · FAQ.

| Program                                            | Variasi                                                                                                                                                                                                                                                                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Integrity Class & Training** (`integrity-class`) | Jalur peserta: **aparatur/pejabat** (training), komunitas, kampus; modul & silabus; **e-learning** (fase 1: tautan ke platform/form eksternal atau unduhan modul; LMS sendiri → backlog); jadwal kelas; CTA "Daftar Kelas" / "Ajukan Training Instansi"                                                                                                       |
| **KALEIDOSKOP** (`kaleidoskop`)                    | Penjelasan Leadership Integrity Index & Checklist; **indikator** (rekam jejak, janji, perilaku, komitmen — final menunggu konfirmasi); metodologi ringkas; CTA utama **"Cek Integritas Pemimpin"** → `/cek-integritas-pemimpin`; publikasi "Kaleidoskop Integritas" (rangkuman tahunan) di Data & Insight. **Tidak** menampilkan skor tokoh bernama di fase 1 |
| **Media Lab & Public Forum** (`media-lab`)         | Komponen: Podcast · **Podcast Mobile ATTACK – Hiace** (foto, spesifikasi, jadwal kunjungan via Kegiatan) · Campus Tour · Diskusi Publik · Biografi tokoh berintegritas (Artikel kategori profil); episode podcast berupa **tautan** ke YouTube/Spotify (tanpa embed); CTA "Undang Podcast Mobile" / "Ajukan Campus Tour"                                      |

**AC:** [ ] Slug tak dikenal → 404. [ ] Tanpa iframe pihak ketiga. [ ] Semua tombol form dari `forms.ts`.

### 4.3 `/kegiatan` & `/kegiatan/[slug]`

Tabs Mendatang/Arsip; filter jenis (kelas, training, podcast keliling, campus tour, diskusi publik, forum, media briefing) & program. Detail: info acara, registrasi (bila mendatang), laporan pasca-acara (peserta, highlight, galeri, dokumen). JSON-LD `Event`.

---

## 5. Artikel — `/artikel` & `/artikel/[slug]`

**Isi (sesuai arsitektur konten Edukasi/Quote/Checklist):** artikel edukasi, opini, explainer ("Apa itu korupsi?"), panduan praktis/checklist ("5 langkah jaga integritas sehari-hari"), **profil & biografi tokoh berintegritas** (Wisdom).

- Explorer (client): pencarian Fuse.js, filter kategori, tema (Wisdom/Science/Spirit + 4 pesan narasi), tahun, tag; sort; paginasi; state di URL (`?kategori=&tema=&q=&hal=`).
- Detail: kategori, judul, penulis, tanggal, waktu baca, isi + TOC, **sumber**, bagikan (Web Share API), konten terkait, CTA kontekstual (Cek Integritas / Gabung).
- **Profil tokoh:** wajib consent, review hukum & netralitas; tidak memuat tokoh yang sedang menjadi peserta pemilu/pilkada (guardrail "Tidak endorse").
- JSON-LD `Article`.
- **AC:** [ ] URL filter dapat dibagikan. [ ] INP < 200ms pada 500 dokumen. [ ] Setiap artikel lolos guardrail editorial.

---

## 6. Data & Insight — `/data-insight` & `/data-insight/[slug]`

**Isi (pilar Science):** riset ringan, policy brief, fact sheet, infografis, **Kaleidoskop Integritas** (rangkuman tahunan KALEIDOSKOP), Integrity Report (backlog), dataset terbuka (CSV).

- Header: "Data bicara. Kita jernihkan." + konteks CPI.
- Explorer sama dengan Artikel (komponen dipakai ulang, preset kategori berbeda).
- Detail: ringkasan eksekutif, **temuan kunci** (data point cards), grafik sederhana (SVG/CSS + tabel alternatif), metodologi & sumber (wajib), unduh PDF/CSV, sitasi.
- JSON-LD `Report` / `Dataset` (bila ada CSV).
- **AC:** [ ] Setiap angka bersumber. [ ] Grafik punya tabel alternatif. [ ] Unduhan langsung tanpa redirect.

---

## 7. Cek Integritas Pemimpin — `/cek-integritas-pemimpin` (KALEIDOSKOP Checklist)

**Tujuan:** Program Adoption ("pengguna checklist") — alat edukasi **non-partisan** untuk membaca integritas pemimpin dengan indikator sederhana.

- Intro: "Populer belum tentu berintegritas. Rekam jejak dan akuntabilitas harus dibaca sejak awal."
- **Indikator** (data-driven, `ChecklistCriterion`): default mengikuti KALEIDOSKOP — **Rekam jejak · Janji · Perilaku · Komitmen** — masing-masing 3–5 pertanyaan + panduan cara mengecek mandiri + tautan sumber publik resmi (mis. e-LHKPN, situs KPU, putusan pengadilan).
- Jawaban: Ya / Tidak / Belum tahu → **ringkasan refleksi per indikator** (bukan skor angka/peringkat seseorang) + langkah lanjut.
- **Tanpa field nama tokoh**, tanpa penyimpanan, tanpa pengiriman data; "Cetak / Simpan PDF" via `window.print()`; tombol bagikan **halaman** (bukan hasil).
- Event analytics anonim saat checklist diselesaikan (Umami custom event tanpa jawaban) → KPI "pengguna checklist".
- Disclaimer tetap: _"Alat edukasi berbasis informasi publik. ATTACK tidak menilai, mendukung, atau menolak individu, kandidat, maupun partai."_
- **AC:** [ ] Berfungsi offline setelah termuat. [ ] Event analytics tidak memuat jawaban. [ ] Teks lolos review hukum & netralitas.

---

## 8. Kampanye — `/kampanye` & `/kampanye/[slug]`

**Isi:** kampanye publik ATTACK (mis. _"Integritas Dimulai dari Diri Kita"_, _"Berani Tolak Korupsi, Berani Perbaiki Negeri"_).

- Listing: kampanye aktif (di atas) + arsip; kartu key visual.
- Detail: headline kampanye (gaya poster: kapital, aksen merah), pesan kunci (dari messaging bank), ajakan tindakan konkret ("5 hal yang bisa kita lakukan hari ini" — format checklist), **materi unduh** (poster, carousel, story — PNG/PDF resmi), hashtag (`#ATTACK`, `#IntegritasUntukIndonesia`) dengan tombol salin, tautan ke akun sosial resmi, konten & kegiatan terkait, CTA Gabung Aktivitas.
- Guardrail: kampanye **nilai**, bukan kampanye politik; tidak menyebut tokoh/partai.
- **AC:** [ ] Materi unduh memakai aset resmi (sesuai alur approval brand). [ ] Status aktif/selesai dihitung dari periode.

---

## 9. Media & Publikasi — `/media`

Boilerplate siap salin · Siaran pers (`/media/siaran-pers/[slug]`) · **Media kit**: logo (semua versi & lockup, SVG/PNG) + panduan singkat penggunaan logo (clear space, ukuran minimum, larangan) · fact sheet · company profile · one pager · foto resmi · **video profil** · **Daftar narasumber/juru bicara** + kutipan juru bicara · Media Q&A (FAQ) · kontak media + form permintaan wawancara (eksternal).

**AC:** [ ] Semua aset unduhan langsung. [ ] Logo yang diunduh adalah file resmi (tidak dirender ulang).

---

## 10. Lapor Penyalahgunaan — `/lapor` (Area Aman: Panduan & Rujukan)

> **ADR-004 v1.2:** label mengikuti mockup, isi adalah literasi pelaporan. ATTACK **tidak menerima** laporan. Tidak ada form yang mengirim data.

Layout `(secure)`: header ringkas, tombol **Keluar Cepat**, tanpa analytics, CSP nonce, `no-store`.

### 10.1 `/lapor` — Lapor Penyalahgunaan: Panduan & Kanal Resmi

| #   | Section                        | Isi                                                                                                                                                                                          |
| --- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero ringkas                   | "Menemukan penyalahgunaan? Laporkan secara aman ke kanal resmi."                                                                                                                             |
| 2   | **Pernyataan peran** (`Alert`) | _"ATTACK adalah wadah aktivitas edukasi, bukan lembaga penegak hukum atau investigasi kasus. Kami tidak menerima laporan. Halaman ini membantu Anda melapor dengan aman ke lembaga yang berwenang."_ |
| 3   | **Kanal resmi**                | Kartu KPK · LAPOR! SP4N · Ombudsman RI · LPSK — ruang lingkup, dukungan anonim, tautan resmi ↗, tanggal verifikasi                                                                           |
| 4   | "Ke mana saya melapor?"        | Pohon keputusan: dugaan tindak pidana korupsi → KPK/APH · pungli/layanan publik buruk → LAPOR!/Ombudsman · butuh perlindungan → LPSK                                                         |
| 5   | **Panduan 5W+1H**              | Accordion: pertanyaan pemandu, contoh kurang baik vs baik, bukti pendukung (tabel di bawah)                                                                                                  |
| 6   | Etika & hukum                  | Laporkan fakta bukan opini; jangan sebar tuduhan di media sosial; jangan memperoleh bukti secara melanggar hukum                                                                             |
| 7   | Hak pelapor                    | Ringkasan perlindungan saksi & pelapor (UU 31/2014 jo. UU 13/2006, LPSK) — review hukum                                                                                                      |
| 8   | Lanjutan                       | Kartu: Keamanan Digital · Latihan Menyusun Laporan                                                                                                                                           |
| 9   | FAQ                            | + JSON-LD `FAQPage`                                                                                                                                                                          |

| Unsur | Pertanyaan pemandu          | Contoh baik                                                           | Bukti                    |
| ----- | --------------------------- | --------------------------------------------------------------------- | ------------------------ |
| What  | Perbuatan apa? Nilainya?    | "Permintaan 'uang pelicin' Rp15 juta untuk meloloskan dokumen tender" | Dokumen tender, kuitansi |
| Who   | Pihak & jabatan? Saksi?     | "Pejabat bagian pengadaan Dinas X (inisial AB)"                       | Struktur organisasi      |
| When  | Tanggal/periode?            | "Maret–Mei 2026; penyerahan 12 April 2026"                            | Bukti transfer           |
| Where | Lokasi & instansi?          | "Kantor Dinas X, Kab. Y"                                              | Foto (tanpa metadata)    |
| Why   | Mengapa diduga melanggar?   | "Pemenang tidak memenuhi syarat teknis"                               | Dokumen spesifikasi      |
| How   | Modus? Bagaimana Anda tahu? | "Diserahkan tunai melalui perantara"                                  | Kronologi tertulis       |

### 10.2 `/lapor/keamanan-digital`

Tips berlabel Wajib/Disarankan: perangkat & jaringan (perangkat pribadi, hindari Wi-Fi kantor, Tor/mode privat) · identitas & komunikasi (email khusus, jangan pakai email kantor) · dokumen & bukti (hapus metadata EXIF/PDF, waspadai watermark) · setelah melapor (simpan nomor registrasi kanal resmi, bersihkan riwayat, Keluar Cepat).

### 10.3 `/lapor/latihan` (client-only, `noindex`)

Banner: _"Alat latihan — semua isian diproses hanya di perangkat Anda."_ Form 5W+1H tanpa field identitas & upload; indikator kelengkapan; output teks terformat (`lib/report-draft.ts`) → **Salin**, **Unduh .txt** (Blob lokal), **Cetak**, lalu kartu kanal resmi tujuan. Tanpa storage/cookie; `autoComplete="off"`, `spellCheck={false}`.

**AC `/lapor/*`:**

- [ ] 0 request ke domain lain (kecuali navigasi saat pengguna mengklik tautan kanal resmi).
- [ ] 0 cookie, 0 storage browser; `no-store`; CSP nonce + `form-action 'none'`.
- [ ] Tidak ada teks yang menyiratkan ATTACK menerima/menindaklanjuti laporan.
- [ ] Keluar Cepat via `location.replace()`, dapat dijangkau keyboard setelah skip link.

---

## 11. Gabung — `/gabung` (target CTA "Gabung Aktivitas")

| Jalur                   | Untuk                                                                                           | CTA (form eksternal)                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Relawan Aktivitas ATTACK         | Warga muda, publik                                                                              | Daftar Relawan                                             |
| Peserta Integrity Class | Publik, komunitas                                                                               | Daftar Kelas                                               |
| Training Instansi       | Aparatur, pejabat, instansi pemerintah                                                          | Ajukan Training                                            |
| Mitra Edukasi           | Akademisi, lembaga pendidikan, organisasi kepemudaan, komunitas sipil, tokoh agama & masyarakat | Ajukan Kolaborasi (+ tautan Pedoman Kolaborasi)            |
| Media Partner           | Media                                                                                           | Hubungi Tim Media                                          |
| Mitra Strategis & Donor | Jejaring profesional, donor                                                                     | Hubungi Tim Kemitraan (+ kebijakan independensi pendanaan) |
| Newsletter              | Semua                                                                                           | Berlangganan                                               |

**Donasi sukarela (`/gabung#donasi`)** — QRIS statis resmi (`siteSettings.donation`): gambar + nama merchant & NMID sebagai teks verifikasi, langkah cocokkan sebelum membayar, prinsip (sukarela, tanpa imbalan/pengaruh, tidak pernah lewat DM/rekening pribadi, tanpa data donatur, dilaporkan di Transparansi). Tanpa payment gateway/form. `status: "preparing"` → empty state. Isi QR diverifikasi `tests/unit/qris.test.ts` (merchant, NMID, CRC, statis). `/kontak` hanya menautkan, jauh dari kotak Lapor. **KONFIRMASI:** izin pengumpulan dana publik & kebijakan penerimaan dana.

**AC:** [ ] Semua tombol dari `forms.ts`, masing-masing dengan catatan privasi.

---

## 12. Kontak — `/kontak`

Alert pengalih ke `/lapor` ("ATTACK tidak menerima laporan kasus") · alamat (Jl. H. Sinen C1 No. 52, Ragunan, Pasar Minggu, Jakarta Selatan 12550) · email umum/media/kemitraan · telepon (bila disetujui) · peta statis + link · `mailto:` per keperluan · sosial media · CTA Gabung Aktivitas. JSON-LD `ContactPoint`.

---

## 13. Halaman Pendukung

| Route                | Isi                                                                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `/kebijakan-privasi` | Data yang (tidak) dikumpulkan, Umami cookieless, form eksternal pihak ketiga, perlakuan `/lapor`, hak subjek data (UU PDP 27/2022) |
| `not-found.tsx`      | Pesan ramah + link Home, Artikel, Cek Integritas                                                                                   |
| `error.tsx`          | Pesan generik tanpa stack trace                                                                                                    |

---

## 14. Perubahan dari v1.1

| v1.1                                                | v1.2                                                          | Alasan                                   |
| --------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------- |
| `/publikasi`                                        | `/artikel` + `/data-insight` + `/media`                       | Nav mockup                               |
| `/edukasi`, `/edukasi/checklist-pemimpin`           | `/cek-integritas-pemimpin` (KALEIDOSKOP)                      | Kartu mockup & program Strategy          |
| `/cara-melapor`                                     | `/lapor` "Lapor Penyalahgunaan" (isi tetap rujukan)           | Label mockup, ADR-004 v1.2               |
| —                                                   | `/kampanye`                                                   | Nav mockup "Kampanye"                    |
| `/program/integrity-pledge` + daftar penanda tangan | Dihapus (backlog)                                             | ADR-009                                  |
| 5 pilar Framework + 6 program                       | 3 peran strategis + 3 program pembuktian                      | Brand Strategy                           |
| Hero: core message                                  | Hero: "Integritas Dimulai dari Diri Kita" + core message band | Mockup (menunggu konfirmasi final)       |
| Transparansi & Media di nav utama                   | Dropdown Tentang & footer                                     | Nav mockup; tetap wajib untuk launch kit |
