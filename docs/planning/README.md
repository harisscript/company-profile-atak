# Blueprint Website Company Profile — ATTACK

> Dokumen perencanaan teknis website company profile **ATTACK (Aksi Talenta Anti Korupsi)**.
> Status: **Draft v1.2** — disesuaikan dengan *Brand Strategy (hasil FGD)* dan *Brand Identity Visual* · Tanggal: 6 Desember 2026 · Tahap: Pra-eksekusi (belum ada kode)

---

## 1. Ringkasan Proyek

ATTACK adalah **kumpulan Aparatur Negara yang peduli pada peningkatan integritas** untuk tata kelola yang lebih baik demi kesejahteraan rakyat. Positioning: **wadah aktivitas edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi** — *bukan* penegak hukum, *bukan* lembaga investigasi kasus, *bukan* alat kampanye politik. Strategic premise: **menyerang perilaku korupsi, bukan orang.** Detail: **[00-konteks-lembaga.md](./00-konteks-lembaga.md)**.

Menurut Brand Identity, website adalah **pusat informasi dan aktivitas digital** yang menyajikan edukasi publik, kampanye integritas, profil organisasi, serta ruang partisipasi masyarakat. Dalam roadmap 90 hari, website adalah bagian dari tahap **Build the Proof (hari 31–60)** dan harus siap sebelum peluncuran publik.

**Core message:** *Integritas bukan jargon, tetapi standar kepemimpinan publik.*
**Sign-off:** *Integritas. Kepemimpinan Bersih. Indonesia Bebas Korupsi.*

### Tujuan utama
1. **Kredibilitas sejak hari pertama** — legalitas, struktur, manifesto, dan *governance proof* untuk lembaga baru (NIB Juni 2026).
2. **Program pembuktian** — menampilkan 3 program resmi: Integrity Class & Training, KALEIDOSKOP, Media Lab & Public Forum.
3. **Standar menilai pemimpin** — alat *Cek Integritas Pemimpin* (checklist KALEIDOSKOP) dan konten *Data & Insight*.
4. **Kampanye & partisipasi** — halaman kampanye publik dan CTA "Gabung Aktivitas".
5. **Media-ready** — press kit, siaran pers, daftar narasumber.
6. **Literasi pelaporan yang aman** — menu "Lapor Penyalahgunaan" berisi panduan & rujukan ke kanal resmi negara, tanpa ATTACK menerima laporan.

### Audiens
| Lapisan | Siapa | Kebutuhan | Halaman kunci |
|---|---|---|---|
| **Prioritas** | Pejabat pemerintahan & pelaku politik | Memahami standar integritas yang dituntut publik; ikut training | Program (Integrity Class & Training), Data & Insight, Tentang |
| Publik | Warga muda, publik umum | Indikator menilai pemimpin, konten mudah dibagikan, cara terlibat | Beranda, Cek Integritas Pemimpin, Artikel, Kampanye, Gabung |
| Stakeholder | Akademisi, media, komunitas sipil, tokoh agama & masyarakat, organisasi kepemudaan, lembaga pendidikan, pegiat anti-korupsi, jejaring profesional | Legitimasi, data, kolaborasi | Media, Data & Insight, Gabung (kemitraan), Transparansi |

---

## 2. Prinsip Desain & Engineering

| Prinsip | Implikasi teknis |
|---|---|
| **Tegas dalam nilai, jernih dalam narasi, nyata dalam program** | Struktur halaman mengikuti mockup Brand Identity; setiap klaim bersumber; program tampil dengan bukti kegiatan. |
| **Non-partisan & tidak menyerang personal** | Guardrail editorial di skema data; tidak ada penilaian/peringkat tokoh bernama; tidak ada endorsement. |
| **Konsistensi brand** | Warna resmi (`#0A1426`, `#E3121B`, `#FFFFFF`, `#F5B400`), rasio 55/20/15/10, aturan logo diterapkan sebagai design token & komponen `<Logo>`. |
| **Transparency by default** | Dokumen tata kelola dapat diunduh; komitmen transparansi bertanggal. |
| **Fast & accessible** | SSG, JS minimal, WCAG 2.2 AA, Lighthouse ≥ 95. |
| **Privacy by design** | Tanpa tracker pihak ketiga; area "Lapor Penyalahgunaan" tanpa cookie, storage, transmisi data. |
| **CMS-ready** | Semua konten lewat *repository layer* (`src/lib/content`). |

---

## 3. Tech Stack

| Lapisan | Pilihan | Catatan |
|---|---|---|
| Framework | **Next.js 16** (App Router, RSC) | Mayoritas SSG; `/lapor/*` dinamis untuk nonce CSP |
| UI runtime | React 19 | |
| Bahasa | TypeScript strict | |
| Styling | **Tailwind CSS v4** (`@theme`) | Token warna resmi brand |
| Komponen | **shadcn/ui** + `lucide-react` | |
| Konten | **File TypeScript lokal** di `src/data/` — **tanpa CMS** | Siap dimigrasi ke Sanity/Strapi/Payload |
| Validasi data | **Zod** | Saat build |
| Pencarian | **Fuse.js** (client-side) | Artikel & Data/Insight |
| Formulir | **Link ke form eksternal** (Tally/Google Form) | ADR-007 |
| Video profil | File MP4/WebM self-hosted (`<video>`), poster image | Tanpa embed YouTube di fase 1 |
| Font | `next/font` (self-hosted) | Menunggu nama font resmi |
| SEO | Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD | |
| Kualitas | ESLint, Prettier, Vitest, Playwright, axe | |
| Container | Docker + Compose + Nginx | Dokumen 07 |
| Hosting | VPS/server sendiri di belakang Cloudflare | |
| CI/CD | GitHub Actions → GHCR → SSH | |
| Analytics | Umami self-hosted, cookieless | KPI: traffic, pengguna checklist, klik daftar program |

---

## 4. Daftar Dokumen

| No | Dokumen | Isi |
|---|---|---|
| 00 | [Konteks Lembaga](./00-konteks-lembaga.md) | Ringkasan 5 referensi: brand core, positioning, audiens, program, identitas visual resmi |
| 01 | [Arsitektur Folder](./01-arsitektur-folder.md) | Pohon `src/app`, `src/components`, `src/data`, `public` |
| 02 | [Skema Data](./02-skema-data.md) | TypeScript interfaces, validasi, mapping CMS |
| 03 | [Sitemap & Spesifikasi Halaman](./03-sitemap-spesifikasi-halaman.md) | IA mengikuti mockup Brand Identity |
| 04 | [Design System & UI/UX](./04-design-system-uiux.md) | Warna resmi, logo, tipografi, graphic language, tone |
| 05 | [Keamanan, Privasi & SEO](./05-keamanan-privasi-seo.md) | Headers, CSP, privasi, SEO |
| 06 | [Roadmap & Aset/Konten](./06-roadmap-aset-konten.md) | Selaras roadmap 90 hari, launch kit |
| 07 | [Docker & Deployment](./07-docker-deployment.md) | Dockerfile, Compose, Nginx, CI/CD |

**Urutan baca:** README → 00 → 06 → 03 → 04 → 01 → 02 → 05 → 07.

---

## 5. Architecture Decision Records

### ADR-001 — SSG sebagai default
Halaman konten di-render statis; update konten = commit + rebuild. Saat CMS → ISR.

### ADR-002 — Data lokal TypeScript, tanpa CMS
Fase 1 **tidak memakai CMS**. Konten di `src/data/*.ts`, divalidasi Zod saat build.

### ADR-003 — Repository layer
Komponen tidak boleh meng-import `src/data/*` langsung; wajib lewat `src/lib/content/*` (ESLint `no-restricted-imports`).

### ADR-004 — "Lapor Penyalahgunaan" = panduan & rujukan, bukan kanal laporan *(revisi v1.2)*
- **Keputusan:** Mengikuti label mockup Brand Identity ("Lapor Penyalahgunaan", route `/lapor`), tetapi **isinya** panduan 5W+1H, tips keamanan digital, alat latihan menyusun laporan (100% di browser), dan **rujukan ke kanal resmi** (KPK, LAPOR! SP4N, Ombudsman RI, LPSK). Fitur "formulir pelaporan online" di mockup **tidak** dibangun.
- **Alasan:** Brand Strategy (FGD) menegaskan ATTACK bukan penegak hukum/investigasi kasus; menerima laporan menimbulkan tanggung jawab keamanan data yang berat; konsisten dengan story IG di deck: *"Lihat cara melapor di link bio."*
- **Riwayat:** v1.0 kanal pengaduan + tiket anonim → v1.1 `/cara-melapor` → v1.2 label `/lapor` "Lapor Penyalahgunaan".

### ADR-005 — Tanpa pihak ketiga di `/lapor/*`
Tanpa analytics, font CDN, embed, pixel, atau error tracker.

### ADR-006 — Deploy berbasis Docker ke server sendiri
Lihat dokumen 07.

### ADR-007 — Partisipasi via form eksternal
Pendaftaran Integrity Class & Training, relawan ("Gabung Aktivitas"), kemitraan, newsletter, permintaan narasumber memakai tautan form eksternal yang URL-nya terpusat di `src/data/forms.ts`.

### ADR-008 — Arsitektur informasi mengikuti mockup Brand Identity *(baru v1.2)*
- **Keputusan:** Navigasi utama = Home · Tentang · Program · Artikel · Data & Insight · Kampanye · Kontak + CTA **Gabung Aktivitas**; Beranda memuat 8 kartu fitur sesuai mockup. Halaman v1.1 yang tidak ada di mockup dilebur: `/publikasi` → `/artikel` + `/data-insight` + `/media`; `/edukasi` → `/cek-integritas-pemimpin` + `/artikel`; `/transparansi` & `/media` tetap ada di dropdown Tentang & footer (governance proof & press kit wajib menurut launch kit).
- **Alasan:** Mockup adalah arahan visual resmi terbaru; konsistensi antara deck, media sosial, dan website.

### ADR-009 — Integrity Pledge ke backlog *(baru v1.2)*
- **Keputusan:** Halaman & data Integrity Pledge dihapus dari fase 1.
- **Alasan:** Tidak termasuk 3 program pembuktian di Brand Strategy; audiens prioritas kini pejabat & pelaku politik sehingga daftar penanda tangan berisiko dipersepsi endorsement elektoral.
- **Syarat dibuka kembali:** SOP pernyataan publik, kebijakan non-partisan, dan review hukum netralitas ASN.

---

### ADR-010 — Keputusan teknis Fase 1 untuk Next.js 16.5 *(baru, saat implementasi)*
- **`cacheComponents` & `partialPrefetching` dinonaktifkan** (default `create-next-app` 16.5 mengaktifkannya). Alasan: situs murni statis dari data lokal; dokumentasi Next menyatakan nonce-based CSP **tidak kompatibel** dengan Partial Prerendering; dan React `<Activity>` (bagian dari Cache Components) mempertahankan state halaman setelah navigasi — tidak diinginkan untuk isian `/lapor/latihan`. Catatan: Next menyatakan kedua fitur akan wajib di major berikutnya → evaluasi ulang (mis. SRI/hash-based CSP) saat upgrade.
- **Dua root layout**: `src/app/(site)/layout.tsx` dan `src/app/(secure)/layout.tsx`. Berpindah antar root layout selalu memicu *full page load*, sehingga skrip analytics & CSP longgar dari halaman umum **tidak pernah terbawa** ke `/lapor`. Konsekuensi: memakai `global-not-found.tsx` (flag eksperimental `experimental.globalNotFound`).
- **Skema Zod sebagai sumber kebenaran**: tipe di `src/types` diturunkan dengan `z.infer` (bukan interface terpisah) agar tipe & validasi tidak pernah berbeda. Struktur field tetap sesuai dokumen 02.
- **`<Logo>` memakai `<img>` biasa**, bukan `next/image`, karena `next/image` menyisipkan atribut `style` inline yang diblokir CSP ketat di `/lapor`.
- **Repository layer dipecah**: `load.ts` (murni, dipakai skrip `validate:content`) dan `store.ts`/`index.ts` (`server-only`, dipakai halaman).

### ADR-011 — SRI (Subresource Integrity) belum diaktifkan *(baru, evaluasi Desember 2026)*
- **Konteks:** halaman umum (SSG) memakai CSP statis dengan `script-src 'self' 'unsafe-inline'`; `/lapor` memakai CSP nonce (`src/proxy.ts`). Diuji apakah `experimental.sri` Next 16.5 memungkinkan menghapus `'unsafe-inline'` tanpa kehilangan SSG.
- **Hasil uji (build produksi, Chrome):** SRI menambahkan atribut `integrity` hanya pada file JS eksternal (Home: 6 dari 39 tag `<script>`). 27 skrip **inline** bawaan Next (payload RSC & bootstrap hydration) tetap diblokir bila `'unsafe-inline'` dihapus — 17–26 pelanggaran CSP per halaman dan halaman tidak interaktif. `/lapor` tetap normal (nonce).
- **Keputusan:** SRI **tidak** diaktifkan sekarang. Alasan: (1) tidak menghapus kebutuhan `'unsafe-inline'`, sehingga manfaat CSP-nya kecil; (2) fitur masih eksperimental; (3) berisiko memutus situs bila CDN (Cloudflare Auto Minify/Rocket Loader) mengubah file JS — hash tidak cocok → skrip ditolak.
- **Mitigasi yang tetap berlaku:** halaman umum tanpa input pengguna & tanpa skrip pihak ketiga selain Umami self-hosted; `/lapor` tetap CSP nonce + `strict-dynamic`; HSTS, `frame-ancestors 'none'`, `object-src 'none'`.
- **Evaluasi ulang bila:** upgrade ke major Next berikutnya (Cache Components wajib — lihat ADR-010), atau Next menyediakan hash otomatis untuk skrip inline. Alternatif manual (menghitung hash skrip inline per halaman pasca-build & menyuntikkannya ke header Nginx) dinilai terlalu rapuh untuk fase 1.

---

### ADR-012 — Pratinjau di GitHub Pages *(baru, Desember 2026)*
- **Keputusan:** sebelum VPS & domain siap, situs dipratinjau di `https://harisscript.github.io/company-profile-atak/` lewat static export (`npm run build:pages-preview`, workflow `pages-preview.yml` setelah CI lulus). **Bukan** peluncuran publik.
- **Pembeda dari produksi:** subpath `/company-profile-atak` (helper `asset()` untuk path gambar/PDF), noindex + robots `Disallow: /`, pita "PRATINJAU" di setiap halaman, analytics mati. Tidak ada header keamanan server, redirect, maupun proxy — `/lapor` **tanpa CSP nonce** di pratinjau. GitHub mencatat IP pengunjung Pages.
- **Ditolak sebagai hosting publik:** GitHub Pages (tanpa header keamanan & CSP nonce `/lapor`) dan Vercel (log platform `/lapor` di luar kendali) — keduanya bertentangan dengan Kebijakan Privasi & ADR-004/005. Produksi tetap VPS (dokumen 07).
- **Dampak ke kode produksi:** nol perilaku — semua pembeda bergantung pada `NEXT_PUBLIC_PAGES_PREVIEW=1`; route OG kini eksplisit `force-static` (memang sudah statis). Diverifikasi: audit privasi 20/20 & smoke 236/236 pada build produksi.

---

## 6. Glosarium

| Istilah | Arti |
|---|---|
| **ATTACK** | Aksi Talenta Anti Korupsi |
| **KALEIDOSKOP** | Program Leadership Integrity Index & Checklist — indikator sederhana membaca rekam jejak, janji, perilaku, komitmen pemimpin |
| **Governance proof** | Bukti tata kelola: struktur, kode etik, advisory board, policy statement |
| **Brand Guardian** | Tim Komunikasi yang menjaga guideline & memberi approval operasional materi brand |
| **Messaging bank** | Kumpulan pesan kunci resmi untuk konsistensi komunikasi |
| **5W+1H** | What, Who, When, Where, Why, How |
| **LAPOR! SP4N** | Sistem Pengelolaan Pengaduan Pelayanan Publik Nasional |
| **LPSK** | Lembaga Perlindungan Saksi dan Korban |
| **NIB** | Nomor Induk Berusaha (OSS) |
