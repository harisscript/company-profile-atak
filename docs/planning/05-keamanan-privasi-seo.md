# 05 — Strategi Keamanan, Privasi & SEO

> Organisasi anti-korupsi yang beranggotakan Aparatur Negara adalah target bernilai tinggi: defacement, situs/akun tiruan, disinformasi yang mencatut nama lembaga, dan upaya mempolitisasi aktivitas ATTACK. Strategi berikut mengasumsikan **lawan yang termotivasi**.

---

## 1. Threat Model Ringkas

| Ancaman                                                      | Dampak                                            | Mitigasi utama                                                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Defacement / takeover deploy                                 | Sangat tinggi (reputasi lembaga baru)             | 2FA semua akun, branch protection, deploy hanya dari CI, SSG (tanpa server mutable), image Docker immutable                  |
| Situs/akun palsu mencatut ATTACK (phishing donasi, hoaks)    | Tinggi                                            | Daftarkan varian domain, DMARC `p=reject`, cantumkan domain & akun sosial resmi di footer & `/media`, verifikasi akun sosial |
| Konten disalahgunakan sebagai materi politik                 | Tinggi (positioning non-partisan, netralitas ASN) | Guardrail editorial (dokumen 04 §7), OG image & judul yang tidak bisa dipotong menjadi klaim partisan                        |
| Pelacakan pengunjung area Lapor Penyalahgunaan               | Tinggi (keselamatan calon pelapor)                | Tanpa pihak ketiga, cookie, storage, & log di `/lapor`                                                                       |
| Kebocoran via Referer saat klik tautan keluar                | Sedang                                            | `Referrer-Policy: no-referrer` global                                                                                        |
| XSS / injeksi script (dependensi)                            | Tinggi                                            | CSP, minim dependensi client, `npm audit`, Trivy                                                                             |
| Clickjacking                                                 | Sedang                                            | `frame-ancestors 'none'` + `X-Frame-Options: DENY`                                                                           |
| Downgrade HTTP / SSL stripping                               | Tinggi                                            | HSTS + preload                                                                                                               |
| Pengalihan form eksternal ke URL berbahaya (salah edit data) | Sedang                                            | URL form terpusat di `src/data/forms.ts`, validasi `https://` + allowlist domain penyedia saat build, review PR              |
| DDoS saat liputan/kampanye                                   | Sedang                                            | SSG + CDN Cloudflare                                                                                                         |
| Supply chain npm                                             | Tinggi                                            | Lockfile, Renovate/Dependabot, review dependensi baru                                                                        |

---

## 2. HTTP Security Headers — `next.config.ts`

### 2.1 Header global

| Header                         | Nilai                                                                                                  | Alasan                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| `Strict-Transport-Security`    | `max-age=63072000; includeSubDomains; preload`                                                         | Paksa HTTPS; submit preload setelah stabil                                    |
| `X-Frame-Options`              | `DENY`                                                                                                 | Anti clickjacking                                                             |
| `X-Content-Type-Options`       | `nosniff`                                                                                              | Cegah MIME sniffing                                                           |
| `Referrer-Policy`              | `no-referrer`                                                                                          | Situs tujuan (termasuk penyedia form & kanal resmi) tidak tahu asal kunjungan |
| `Permissions-Policy`           | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()` | Matikan API sensitif & pelacakan iklan                                        |
| `Cross-Origin-Opener-Policy`   | `same-origin`                                                                                          | Isolasi window                                                                |
| `Cross-Origin-Resource-Policy` | `same-origin`                                                                                          | Aset tidak di-embed lintas origin                                             |
| `X-DNS-Prefetch-Control`       | `off`                                                                                                  | Hindari DNS lookup bocor untuk link eksternal                                 |
| `Content-Security-Policy`      | lihat 2.2                                                                                              |                                                                               |

Konfigurasi tambahan: `poweredByHeader: false`, `images.remotePatterns: []`, `productionBrowserSourceMaps: false`, `output: 'standalone'` (dokumen 07), `redirects()` untuk URL kampanye & tautan lama (`/gabung-aktivitas`, tautan lama `/gabung-gerakan`, `/cek`, `/kelas`, `/manifesto`, `/cara-melapor`, `/publikasi`).

**Sketsa struktur (bukan implementasi final):**

```ts
// next.config.ts — kerangka
export default {
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return [
      // CSP statis untuk semua path KECUALI /lapor dan /lapor/* (yang memakai CSP nonce dari proxy.ts)
      {
        source: "/((?!lapor(?:/|$)).*)",
        headers: [...securityHeaders, { key: "Content-Security-Policy", value: STATIC_CSP }],
      },
      {
        source: "/lapor",
        headers: [...securityHeaders, { key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/lapor/:path*",
        headers: [...securityHeaders, { key: "Cache-Control", value: "no-store" }],
      },
      {
        source: "/documents/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/gabung-aktivitas", destination: "/gabung", permanent: false },
      { source: "/gabung-gerakan", destination: "/gabung", permanent: true }, // tautan lama
      { source: "/cek", destination: "/cek-integritas-pemimpin", permanent: false },
      { source: "/kelas", destination: "/program/integrity-class", permanent: false },
      { source: "/manifesto", destination: "/tentang/manifesto", permanent: true },
      { source: "/cara-melapor/:path*", destination: "/lapor/:path*", permanent: true },
      { source: "/publikasi/:path*", destination: "/data-insight/:path*", permanent: true },
    ];
  },
} satisfies NextConfig;
```

### 2.2 Strategi Content Security Policy (dua tingkat)

**Masalah:** Next.js App Router menyisipkan inline script untuk hydration; CSP tanpa `'unsafe-inline'` butuh nonce per request (route menjadi dinamis).

**Tingkat A — Halaman SSG `(site)`** (CSP statis):

```
default-src 'self';
script-src 'self' 'unsafe-inline' [ANALYTICS_ORIGIN];
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self' [ANALYTICS_ORIGIN];
object-src 'none';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
frame-src 'none';
upgrade-insecure-requests;
```

- Form eksternal & media sosial hanya berupa **tautan** (bukan embed) → tidak perlu membuka `frame-src`/`script-src` untuk pihak ketiga.
- Trade-off `'unsafe-inline'` diterima (tidak ada input pengguna yang dirender server, eksfiltrasi dibatasi `connect-src`). Evaluasi SRI/hash-based CSP di Fase 4 (hardening).

**Tingkat B — Area aman `/lapor/*`** (nonce via `src/proxy.ts`, matcher `/lapor/:path*`):

```
default-src 'self';
script-src 'self' 'nonce-{RANDOM}' 'strict-dynamic';
style-src 'self' 'nonce-{RANDOM}';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self';
object-src 'none';
base-uri 'none';
form-action 'none';
frame-ancestors 'none';
frame-src 'none';
upgrade-insecure-requests;
```

- `form-action 'none'` — area ini memang tidak boleh mengirim form ke mana pun.
- `blob:` di `img-src` hanya bila diperlukan; unduh `.txt` draf laporan memakai `URL.createObjectURL` (navigasi download, bukan fetch).
- Tanpa `report-uri` di area ini.

**Validasi:** securityheaders.com (A+), Mozilla Observatory (≥ A), CSP Evaluator.

---

## 3. Privasi

### 3.1 Prinsip umum

- **Website tidak menyimpan data pribadi pengunjung.** Tidak ada akun, database, maupun form internal di fase 1.
- Data partisipasi (Gabung Aktivitas/relawan, Integrity Class, training instansi, kolaborasi, undangan Podcast Mobile, newsletter) dikumpulkan oleh **penyedia form eksternal** (ADR-007) → konsekuensi:
  - Kebijakan Privasi menyebutkan penyedia, data yang diminta, tujuan, retensi, dan siapa di ATTACK yang mengakses.
  - Pilih penyedia yang memungkinkan menonaktifkan tracking/analytics form (rekomendasi: Tally) dan aktifkan 2FA pada akun form.
  - Setiap `ExternalForm.privacyNote` ditampilkan di samping tombol.
- Data pribadi pengurus, narasumber, dan tokoh yang diprofilkan hanya dipublikasi dengan consent tercatat; **afiliasi instansi ASN** hanya bila disetujui.
- Analytics: **Umami self-hosted, cookieless**, tanpa IP tersimpan — mengukur indikator Brand Strategy: _traffic website_ (Visibility), klik CTA form (Engagement), **jumlah pengguna checklist** (Program Adoption, event `checklist_completed` **tanpa jawaban**), unduhan materi kampanye & data. Script hanya di layout `(site)`; tidak ada Google Analytics, Meta Pixel, tag manager.
  - _Implementasi:_ `src/lib/analytics.ts`. Event: `form_cta_click` (properti `form` = id form), `file_download` (`file` = path materi, `kind` = jenis), `checklist_completed` (tanpa properti). Klik dilacak lewat atribut `data-umami-event` (tanpa JS tambahan). Properti hanya identitas materi — tidak pernah isian/jawaban pengguna.
- **Cek Integritas Pemimpin**: jawaban checklist hanya di memori browser — tidak disimpan, tidak dikirim, tidak ada field nama tokoh.
- **Video profil** di-host sendiri (`/videos/`) agar tidak memuat player/tracker YouTube.

### 3.2 Aturan teknis area `/lapor/*`

| Aturan                       | Implementasi                                                               | Verifikasi                                        |
| ---------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------- |
| Tanpa pihak ketiga           | Layout `(secure)` tanpa analytics; font self-hosted                        | Network: semua request ke origin sendiri          |
| Tanpa cookie                 | Tidak ada session; proxy tidak menyetel cookie                             | Response tanpa `Set-Cookie`                       |
| Tanpa storage browser        | Latihan memakai React state saja                                           | Review kode + test                                |
| Tanpa transmisi isi form     | Tidak ada fetch/Server Action; `connect-src 'self'` + `form-action 'none'` | Network saat menyusun & mengunduh draf: 0 request |
| Tanpa cache                  | `Cache-Control: no-store`                                                  | Header check                                      |
| Tautan keluar aman           | Kanal resmi: `rel="noopener noreferrer"`, `<Link prefetch={false}>`        | Review                                            |
| Error tanpa data             | Tidak ada error tracker                                                    | Review bundle                                     |
| Teks tidak bocor ke ekstensi | `spellCheck={false}`, `autoComplete="off"`, `data-gramm="false"`           | Review                                            |

### 3.3 Log server/CDN

| Platform                  | Tindakan                                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Nginx (Docker, utama)** | `log_format` tanpa `$remote_addr`, `$http_user_agent`, `$http_referer`, query string; `access_log off` untuk `/lapor`; detail di dokumen 07 §6 |
| **Cloudflare**            | Matikan Web Analytics/Zaraz/RUM untuk `/lapor*`; Logpush tanpa `ClientIP` bila dipakai                                                         |
| **Vercel (alternatif)**   | Tanpa Log Drains/Web Analytics untuk area aman; sebutkan retensi log platform di Kebijakan Privasi                                             |

### 3.4 Kepatuhan & dokumentasi

- **Kebijakan Privasi** selaras **UU No. 27/2022 (PDP)**.
- **Netralitas ASN & guardrail non-partisan**: karena anggota adalah Aparatur Negara dan audiens prioritas adalah pejabat & pelaku politik, Kebijakan Non-Partisan & Independensi dipublikasi di `/transparansi` dan dirujuk dari halaman KALEIDOSKOP, Cek Integritas Pemimpin, Kampanye, dan profil tokoh.
- Metadata dokumen publik (EXIF, author PDF) dibersihkan — checklist di PR template.
- `/.well-known/security.txt` (RFC 9116) — _implementasi:_ route statis `src/app/.well-known/security.txt/route.ts` (bukan file di `public/`) agar `Canonical` mengikuti `NEXT_PUBLIC_SITE_URL` dan `Expires` selalu ±1 tahun dari waktu build. `Contact` memakai email resmi bila sudah diisi di `src/data/site.ts`, sementara ini halaman `/kontak`.

### 3.5 Keamanan proses & akun

- 2FA (hardware key/TOTP) wajib: GitHub, registrar, Cloudflare, VPS, email domain, **akun penyedia form**, akun media sosial.
- Branch `main` diproteksi; deploy production hanya dari CI dengan approval.
- DNS: DNSSEC, CAA, SPF/DKIM/DMARC `p=reject` (mencegah email palsu atas nama ATTACK).
- Renovate/Dependabot mingguan; `npm audit --audit-level=high` & Trivy di CI.

---

## 4. SEO

### 4.1 Metadata

- **Root layout:** `metadataBase`, `title: { default: 'ATTACK — Integritas bukan jargon, tetapi standar kepemimpinan publik', template: '%s | ATTACK' }`, description dari sub-tagline, `openGraph` (`locale: 'id_ID'`, `siteName: 'ATTACK'`), `twitter: summary_large_image`, `formatDetection: { telephone: false }`.
- **Helper `lib/seo.ts`** — `buildMetadata({ title, description, path, image?, type?, publishedTime?, noIndex? })` + canonical.
- **Kata kunci target** (natural): "edukasi integritas", "kepemimpinan bersih", "cek integritas pemimpin", "standar kepemimpinan publik", "integrity class", "kaleidoskop integritas", "anti korupsi", "cara melapor korupsi", "Aksi Talenta Anti Korupsi".
- **`noindex`:** `/lapor/latihan` (alat, bukan konten) dan `/_styleguide`. `/lapor` & `/lapor/keamanan-digital` **di-index** (edukasi publik; menangkap pencarian "lapor korupsi" dan mengarahkannya ke kanal resmi).

### 4.2 Sitemap & robots dinamis

- `app/sitemap.ts` dari `lib/content`: route statis + `/program/{slug}` + `/kegiatan/{slug}` + `/artikel/{slug}` + `/data-insight/{slug}` + `/kampanye/{slug}` + `/media/siaran-pers/{slug}` dengan `lastModified = updatedAt`; kecualikan `noIndex` & non-published.
- `app/robots.ts`: `allow: '/'`, `disallow: ['/lapor/latihan', '/_styleguide', '/api/']`, `sitemap`.
- PDF di `/documents/` boleh di-crawl.

### 4.3 Structured data (JSON-LD)

| Halaman                                        | Schema                                                                                                                                                                                                                                              |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Root/Home                                      | `NGO`: `name` "ATTACK", `alternateName` "Aksi Talenta Anti Korupsi", `legalName`, `url`, `logo`, `foundingDate`, `address`, `slogan` (core message), `sameAs` (IG, TikTok, YouTube), `contactPoint` · `WebSite` (+ `SearchAction` ke `/artikel?q=`) |
| Semua turunan                                  | `BreadcrumbList`                                                                                                                                                                                                                                    |
| `/program/integrity-class`                     | `Course`                                                                                                                                                                                                                                            |
| `/program/kaleidoskop`, `/program/media-lab`   | `CreativeWork`                                                                                                                                                                                                                                      |
| `/kegiatan/[slug]`                             | `Event`                                                                                                                                                                                                                                             |
| `/artikel/[slug]`, `/media/siaran-pers/[slug]` | `Article` / `NewsArticle`                                                                                                                                                                                                                           |
| `/data-insight/[slug]`                         | `Report` (+ `Dataset` bila ada CSV)                                                                                                                                                                                                                 |
| `/kampanye/[slug]`                             | `CreativeWork`                                                                                                                                                                                                                                      |
| `/tentang/manifesto`                           | `VideoObject` (video profil) — hanya bila video ada di data (`uploadDate` wajib di skema)                                                                                                                                                           |
| `/lapor`, FAQ program                          | `FAQPage`                                                                                                                                                                                                                                           |
| `/media`                                       | `NGO` + `ContactPoint` (media)                                                                                                                                                                                                                      |

Render via `<JsonLd>` (nonce di area aman), escape `<` → `<`.

### 4.4 OG Image

- Default: navy `#0A1426` + panah merah-emas + logo full color (≥ 120px) + core message.
- Dinamis untuk program, kegiatan, artikel, data & insight, kampanye, manifesto: eyebrow emas (kategori) + judul kapital + logo. Dibuat saat build dengan font lokal.
- **Guardrail:** OG image tidak memuat foto tokoh/kandidat pada konten yang berpotensi politis.
- _Implementasi:_ renderer bersama `src/lib/og.tsx` (`next/og`, font Montserrat sementara di `src/assets/fonts`). Default di URL tetap `/og.png` dan dipasang eksplisit oleh `buildMetadata` — karena `openGraph` halaman menimpa gambar warisan layout. Halaman dengan file `opengraph-image.tsx` sendiri wajib memberi `ownOgImage: true` (dijaga unit test). OG khusus: program, kegiatan, artikel, data & insight, kampanye, siaran pers, manifesto, Cek Integritas Pemimpin.
- _Web App Manifest:_ `src/app/manifest.ts`; ikon 192/512/maskable dibuat `scripts/build-brand-assets.mjs` ke `public/icons/`.

### 4.5 Technical SEO & performa

| Target                       | Nilai                |
| ---------------------------- | -------------------- |
| LCP                          | < 2.0 s (p75 mobile) |
| CLS                          | < 0.05               |
| INP                          | < 200 ms             |
| Lighthouse (semua kategori)  | ≥ 95                 |
| First Load JS halaman konten | < 90 KB gzip         |

- Canonical di setiap halaman; `/artikel?…`, `/data-insight?…`, `/kegiatan?…` → canonical ke halaman dasar.
- 404 sungguhan untuk slug tidak ada.
- Daftarkan ke Google Search Console & Bing Webmaster setelah launch (KPI Awareness: _brand search_).

---

## 5. Checklist Verifikasi Pra-Launch

- [ ] securityheaders.com → **A+**; Mozilla Observatory → **≥ A**; SSL Labs → **A+**
- [ ] CSP Evaluator tanpa temuan "High" untuk `/lapor`
- [ ] `/lapor/*`: 0 request pihak ketiga, 0 cookie, 0 storage, `no-store`, CSP nonce, `form-action 'none'`
- [ ] Log Nginx terverifikasi tidak mencatat apa pun untuk `/lapor` & tanpa IP di path lain
- [ ] Semua `ExternalForm.url` HTTPS, domain penyedia sesuai allowlist, akun form ber-2FA
- [ ] DNSSEC, CAA, SPF/DKIM/DMARC aktif
- [ ] `npm audit` & Trivy bersih level high/critical
- [ ] Rich Results Test lulus: NGO, Event, Article, FAQPage, BreadcrumbList
- [ ] `sitemap.xml` & `robots.txt` valid
- [ ] Lighthouse ≥ 95 di Home, Program detail, Artikel, Data & Insight, Cek Integritas Pemimpin, Kampanye, Lapor Penyalahgunaan
- [ ] Event analytics `checklist_completed` terverifikasi tidak membawa jawaban/isi checklist
- [ ] Seluruh konten tayang lolos guardrail editorial (dokumen 04 §7)
