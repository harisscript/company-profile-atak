# 06 — Roadmap Pengerjaan & Kebutuhan Aset/Konten

> Estimasi untuk **1 developer senior fullstack** + Brand Guardian (Tim Komunikasi) ATTACK sebagai penanggung jawab konten & approval. ±6 minggu kerja.
> Prinsip dari Brand Strategy: *"Peluncuran harus membawa narasi, visual, kanal, program, dan bukti kredibilitas secara bersamaan."* Website harus **Proof Ready** sebelum peluncuran publik.

---

## 1. Keselarasan dengan Roadmap Eksekusi 90 Hari ATTACK

| Tahap ATTACK | Hari | Output brand | Pekerjaan website |
|---|---|---|---|
| **Lock the Brand** | 0–30 | Platform brand, positioning, tagline, manifesto, visual identity, SOP pernyataan publik → *Brand Locked* | **Fase 0** (pengumpulan konten & aset, wireframe/hi-fi) + **Fase 1** (fondasi teknis dengan data dummy dari dokumen 00) |
| **Build the Proof** | 31–60 | Launch kit, video profil, **website**, press kit, kalender konten, desain 2–3 program → *Proof Ready* | **Fase 2–4** → **R1: Proof Ready** (website lengkap di staging, disetujui Brand Owner) |
| **Launch & Consolidate** | 61–90 | Peluncuran publik, media briefing, aktivasi konten, forum awal, stakeholder outreach, tracking respons → *Public Launch* | **Fase 5** → **R2: Public Launch** (production, sinkron dengan media briefing) + monitoring indikator |

> Bila brand belum *Locked* saat Fase 1 dimulai, pengembangan tetap jalan karena semua copy brand berada di `src/data` (dapat diganti tanpa ubah komponen).

---

## 2. Timeline

```mermaid
gantt
    title Roadmap Website ATTACK (selaras roadmap 90 hari)
    dateFormat  YYYY-MM-DD
    axisFormat  %d %b
    section Lock the Brand
    F0 Konten, aset resmi, hi-fi             :f0, 2026-12-07, 7d
    F1 Fondasi, design system, Docker        :f1, after f0, 7d
    section Build the Proof
    F2 Home, Tentang, Program, Gabung        :f2, after f1, 8d
    F3 Konten: Artikel, Data & Insight, Kampanye, Media :f3, after f2, 7d
    F4 Cek Integritas, Lapor, hardening      :f4, after f3, 6d
    R1 Proof Ready (staging)                 :milestone, r1, after f4, 0d
    section Launch & Consolidate
    F5 Konten riil, UAT, deploy production   :f5, after f4, 5d
    R2 Public Launch                         :milestone, r2, after f5, 0d
```

*(Tanggal ilustratif — sesuaikan dengan hari ke-0 roadmap 90 hari ATTACK.)*

---

## 3. Detail Milestone

### Fase 0 — Persiapan Konten & Aset (Minggu 0)
| Tugas | PIC | Output |
|---|---|---|
| Kickoff; konfirmasi daftar dokumen 00 §10 (domain, font, hero copy, indikator KALEIDOSKOP, peran tokoh) | Dev + Brand Owner | Keputusan tertulis |
| Serah terima **aset brand resmi**: logo SVG semua versi & lockup, file font, elemen grafis (panah, diagonal, siluet kota, pola titik) | Brand Guardian | `public/brand/` |
| Hi-fi Home (mengikuti mockup Brand Identity) desktop & mobile + wireframe halaman lain | Dev/Desainer | Disetujui Brand Owner |
| Buat form eksternal (8 `ExternalFormId`) | Brand Guardian + Dev | URL → `forms.ts` |
| Domain (`attack.or.id`/`attack.id`), email berdomain, DNS/Cloudflare, varian domain anti-phishing | Dev + ATTACK | Akses ber-2FA |
| Server (VPS) & akun GHCR | Dev + ATTACK | ADR |
| Review hukum: Kebijakan Privasi, Kebijakan Non-Partisan & Independensi, teks Lapor Penyalahgunaan, pertanyaan checklist KALEIDOSKOP | Penasihat hukum | Teks disetujui |

**Exit:** aset brand resmi diterima, hi-fi Home disetujui, domain siap, ≥ 70% konten R1 tersedia.

### Fase 1 — Fondasi & Design System (Minggu 1)
| # | Tugas | Ref |
|---|---|---|
| 1.1 | Init Next.js 16 + TS strict + Tailwind v4 + shadcn, ESLint (`no-restricted-imports @/data`, larangan hex literal), Prettier | 01 |
| 1.2 | **Token warna resmi** (`#0A1426`, `#E3121B`, `#FFFFFF`, `#F5B400` + turunan), font, `Section tone` | 04 §1–3 |
| 1.3 | `components/brand/`: `<Logo>` (versi, lockup, clear space, min 120px), `KvArrow`, `DotPattern`, `IconCircle`, `Eyebrow` | 04 §2, §4 |
| 1.4 | `src/types`, Zod, `lib/content`, `integrity.ts` (guardrail, consent, sumber data, approval) | 02 |
| 1.5 | `src/data` diisi dari dokumen 00 (brand core, nilai, peran, guardrail, program) + dummy untuk konten lain | 00, 02 |
| 1.6 | Layout `(site)` & `(secure)`: header (nav mockup + Gabung Gerakan), mobile nav 8 item, footer sign-off, JoinCtaBand | 03 §1 |
| 1.7 | Security headers, redirects | 05 |
| 1.8 | `lib/seo.ts`, root metadata, `JsonLd`, `SourceNote` | 05 |
| 1.9 | CI (lint, typecheck, validate:content, test, build) + Dockerfile & compose dev + `/api/health` + Trivy | 07 |
| 1.10 | Preview environment (`noindex`, password) + `/_styleguide` | — |

**Exit:** CI & image hijau, style guide menampilkan seluruh token/komponen brand, header & hero sesuai mockup.

### Fase 2 — Home, Tentang, Program, Gabung (Minggu 2)
| # | Halaman |
|---|---|
| 2.1 | **Home**: hero, 8 kartu fitur, bar statistik (kondisional), core message band, why now, 3 program, approach, kampanye aktif, kegiatan, konten terbaru, CTA |
| 2.2 | `/tentang` (brand core, 3 peran, batas diferensiasi, nilai, Wisdom-Science-Spiritual, guardrail, makna logo), `/tentang/manifesto` (+ video profil), `/tentang/struktur` (+ narasumber), `/tentang/legalitas` |
| 2.3 | `/transparansi` (governance proof, kebijakan, independensi pendanaan) |
| 2.4 | `/program` + 3 detail (Integrity Class & Training, KALEIDOSKOP, Media Lab & Public Forum incl. Podcast Mobile) + `/kegiatan` |
| 2.5 | `/gabung`, `/kontak`, `/kebijakan-privasi`, 404, error |

### Fase 3 — Konten & Kampanye (Minggu 3)
| # | Fitur |
|---|---|
| 3.1 | `ContentExplorer` (Fuse.js, filter, URL state) dipakai di `/artikel` & `/data-insight` |
| 3.2 | Detail artikel (profil tokoh dengan guardrail), detail data & insight (key findings, grafik + tabel, unduh PDF/CSV) |
| 3.3 | `/kampanye` + detail (aset unduh, hashtag copy, aksi) |
| 3.4 | `/media` (media kit: logo resmi, palet, video, fact sheet, narasumber, FAQ) + siaran pers |
| 3.5 | Unit test explorer & filter |

### Fase 4 — Cek Integritas, Lapor, Hardening (Minggu 4)
| # | Fitur |
|---|---|
| 4.1 | `/cek-integritas-pemimpin` (indikator data-driven, ringkasan refleksi, cetak, event analytics tanpa jawaban) |
| 4.2 | `proxy.ts` nonce CSP + `form-action 'none'` untuk `/lapor/*`; layout `(secure)` + Keluar Cepat |
| 4.3 | `/lapor` (pernyataan peran, kanal resmi terverifikasi, pohon keputusan, 5W+1H, hak pelapor, FAQ), `/lapor/keamanan-digital`, `/lapor/latihan` + `report-draft.ts` + test |
| 4.4 | Sitemap, robots, OG dinamis, JSON-LD lengkap |
| 4.5 | Audit a11y (axe, keyboard, screen reader), performa (Lighthouse ≥ 95), privasi `/lapor` (4 browser termasuk Tor) |
| 4.6 | Provision server staging/production, Nginx, `deploy.sh`/`rollback.sh`, uji rollback |
| 4.7 | Review Brand Guardian atas seluruh halaman → **R1 Proof Ready** (approval Brand Owner) |

### Fase 5 — Launch (Minggu 5)
| # | Tugas |
|---|---|
| 5.1 | Konten riil final masuk; proofreading; seluruh `editorialReview` terisi |
| 5.2 | UAT pengurus; perbaikan |
| 5.3 | Deploy production; verifikasi checklist pra-launch (05 §5) |
| 5.4 | **R2 Public Launch** bersamaan dengan media briefing; tautan `/media` & `/kampanye/[slug]` siap dibagikan |

### Pasca-Launch (hari 61–90 dan seterusnya)
| Tugas | Indikator Brand Strategy |
|---|---|
| Dashboard Umami: traffic, klik CTA per form, pengguna checklist, unduhan materi | Visibility, Engagement, Program Adoption |
| Search Console & Bing, submit sitemap | Visibility (brand search) |
| Laporan bulanan untuk "Monitoring & Evaluasi" brand | Semua |
| Update konten mengikuti kalender konten 30–90 hari | Engagement |
| Verifikasi tautan kanal resmi tiap 90 hari | — |
| HSTS preload, monitoring uptime | — |

### Backlog Fase Berikutnya
1. **Migrasi headless CMS** dengan workflow approval (Brand Guardian → Brand Owner).
2. **Form internal** (pendaftaran, newsletter) + database.
3. **E-learning/LMS** untuk Integrity Class & Training.
4. **KALEIDOSKOP Index** dengan metodologi publik (setelah review hukum & netralitas).
5. **Integrity Pledge** (ADR-009) — bila SOP & review hukum siap.
6. Jadwal & peta **Podcast Mobile** interaktif; arsip episode.
7. Integrity Report & Annual Forum microsite; chapter regional.
8. i18n Bahasa Inggris.

---

## 4. Checklist Aset & Konten (Launch Kit → Website)

Legenda: **R1** = wajib untuk Proof Ready · **R2** = wajib untuk Public Launch · **Next** = pasca-launch. ✔ = sudah tersedia di `docs/referensi/`.

### 4.1 Narasi & Dokumen
| Item | Rilis |
|---|---|
| - [x] Positioning statement, purpose, vision, mission, core message, brand promise, nilai, guardrail ✔ | R1 |
| - [ ] **Konfirmasi copy hero** (mockup "Integritas Dimulai dari Diri Kita" vs core message) | R1 |
| - [ ] **Manifesto** final + penanda tangan | R1 |
| - [ ] Profil lembaga (company profile PDF) & one pager | R1 |
| - [ ] **Boilerplate** (≤ 100 kata) | R1 |
| - [ ] **Messaging bank** (pesan kunci per audiens & isu) | R1 |
| - [ ] FAQ umum, program, KALEIDOSKOP, lapor, media | R1 |
| - [ ] **Kutipan juru bicara** + daftar **narasumber** (nama, keahlian, foto, consent) | R1 |
| - [ ] Founder bio; konfirmasi peran Agres Setiawan | R1 |

### 4.2 Identitas & Template
| Item | Rilis |
|---|---|
| - [x] Palet warna resmi & rasio ✔ · aturan logo ✔ · graphic language ✔ | R1 |
| - [x] File logo resmi PNG (warna & monokrom; horizontal, vertikal, logogram) ✔ — **SVG masih diperlukan** untuk cetak/kualitas maksimal | R1 |
| - [ ] **Nama & file font resmi** (headline, subheadline, body) + lisensi web | R1 |
| - [x] Key visual panah (`VEKTOR KV`, PNG) ✔ · [ ] elemen grafis lain (siluet kota, pola titik, shield outline) | R1 |
| - [ ] Media kit (ZIP) | R1 |
| - [ ] Template sosial media (untuk konsistensi OG & aset kampanye) | R2 |

### 4.3 Kanal & Konten
| Item | Rilis |
|---|---|
| - [ ] **Video profil** (MP4 ≤ 30 MB, 1080p, + subtitle `.vtt` + poster) | R1 |
| - [ ] Akun sosial resmi (Instagram `attack.indonesia`?, TikTok, YouTube) + tautan | R1 |
| - [ ] **Minimal 6 konten**: 3 artikel (edukasi/explainer/panduan) + 3 data & insight (mis. fact sheet CPI, policy brief, infografis dampak korupsi) dengan sumber | R1 |
| - [ ] Kampanye pertama: judul, periode, key visual, pesan, aksi, aset unduh (feed/carousel/story/poster), hashtag | R1 |
| - [ ] Kalender konten 30–90 hari (untuk jadwal publikasi website) | R2 |
| - [ ] Profil/biografi tokoh berintegritas (consent + review hukum) | Next |

### 4.4 Program & Kredibilitas
| Item | Rilis |
|---|---|
| - [x] 3 program pembuktian ✔ | R1 |
| - [ ] Per program: latar, format, sasaran audiens, komponen, hasil yang diharapkan, status, CTA | R1 |
| - [ ] Integrity Class & Training: silabus/modul, jalur aparatur vs publik, jadwal kelas pertama | R1 |
| - [ ] **KALEIDOSKOP**: set indikator final + 3–5 pertanyaan per indikator + panduan cek mandiri + sumber resmi (review hukum & netralitas) | R1 |
| - [ ] Media Lab & Public Forum: foto & spesifikasi **Podcast Mobile ATTACK – Hiace** (foto asli, bukan render mockup bila sudah ada), rencana campus tour & diskusi publik | R1 |
| - [ ] **Agenda publik** 3 bulan (kegiatan) | R1 |
| - [ ] **Press release** peluncuran | R2 |
| - [ ] Rencana kolaborasi & daftar mitra yang **sudah setuju** logonya ditampilkan | R2 |

### 4.5 Governance Proof & Legal
| Item | Rilis |
|---|---|
| - [x] NIB 1206260077888 ✔ | R1 |
| - [ ] Akta pendirian & SK Kemenkumham (atau status) | R1 |
| - [ ] Struktur pengurus + advisory board (nama, jabatan, periode, foto, bio, consent) | R1 |
| - [ ] Kode etik · **Kebijakan Non-Partisan & Independensi** · **Pedoman Kolaborasi** · **SOP Pernyataan Publik** (ringkasan publik) · konflik kepentingan · penerimaan dana | R1 |
| - [ ] Daftar komitmen tata kelola bertanggal | R1 |
| - [ ] Kebijakan Privasi (UU PDP, form eksternal) | R1 |
| - [ ] Laporan keuangan TB 2026 | Next |

### 4.6 Lapor Penyalahgunaan (rujukan)
| Item | Rilis |
|---|---|
| - [ ] Verifikasi URL kanal resmi (KPK, LAPOR! SP4N, Ombudsman RI, LPSK) | R1 |
| - [ ] Teks pernyataan peran & hak pelapor (review hukum) | R1 |

### 4.7 Teknis
| Item | Rilis |
|---|---|
| - [ ] Domain + email berdomain + DNS/Cloudflare (2FA) | R1 |
| - [ ] VPS + SSH, GHCR, akun form eksternal (2FA), server Umami | R1 |
| - [ ] Penunjukan **Brand Guardian** (approver konten website) & Brand Owner | R1 |

---

## 5. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Brand belum *Locked* (hero copy, font, indikator) saat build | Rework | Copy & indikator di `src/data`, font via token; keputusan di Fase 0 |
| Mockup memakai angka statistik & logo mitra placeholder | Klaim palsu merusak kredibilitas | Validasi build menolak stat tanpa sumber; logo mitra hanya dengan izin |
| Mockup menyebut "formulir pelaporan online" | Ekspektasi ATTACK menerima laporan | ADR-004 v1.2: label "Lapor Penyalahgunaan" + pernyataan peran yang jelas |
| Audiens prioritas pejabat & politisi → konten dipersepsi partisan | Sangat tinggi (reputasi, netralitas ASN) | 6 guardrail, `editorialReview`, review hukum untuk KALEIDOSKOP & profil tokoh, tanpa skor individu |
| Konten R1 (manifesto, video, program) terlambat | Launch hanya "wajah visual" | R2 ditunda daripada rilis tanpa bukti; prioritas checklist R1 |
| Aset kampanye tidak melalui approval brand | Inkonsistensi visual | Alur approval tercatat di `editorialReview.approvedBy` |
| Perubahan scope | Jadwal mundur | Backlog kecuali menyangkut legal/keselamatan |

---

## 6. Definition of Done
- [ ] Sesuai spesifikasi & AC dokumen 03; tampilan konsisten dengan mockup Brand Identity
- [ ] Hanya memakai token warna resmi & komponen `<Logo>` (tanpa hex literal / logo hasil ketik ulang)
- [ ] Data via `lib/content`; lolos `validate:content` (guardrail, consent, sumber, approval)
- [ ] Copy sesuai tone of voice & 6 guardrail non-partisan
- [ ] Responsif 360–1920px; WCAG 2.2 AA
- [ ] Metadata & JSON-LD terpasang
- [ ] CI & image Docker hijau
- [ ] Tidak menambah request pihak ketiga (terutama `/lapor`)
