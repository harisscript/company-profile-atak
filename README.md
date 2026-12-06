# company-profile-atak

Website company profile **ATTACK (Aksi Talenta Anti Korupsi)** — gerakan edukasi publik untuk kepemimpinan bersih, berintegritas, dan anti-korupsi.

> *Integritas bukan jargon, tetapi standar kepemimpinan publik.*

## Status

Tahap perencanaan selesai (blueprint v1.2). Pengembangan Fase 1 (fondasi teknis) sedang berjalan.

## Dokumentasi

Seluruh blueprint ada di [`docs/planning/`](./docs/planning/README.md):

| Dokumen | Isi |
|---|---|
| [00 — Konteks Lembaga](./docs/planning/00-konteks-lembaga.md) | Brand core, positioning, audiens, program, identitas visual |
| [01 — Arsitektur Folder](./docs/planning/01-arsitektur-folder.md) | Struktur `src/app`, `src/components`, `src/data`, `public` |
| [02 — Skema Data](./docs/planning/02-skema-data.md) | TypeScript interfaces & mapping ke headless CMS |
| [03 — Sitemap & Halaman](./docs/planning/03-sitemap-spesifikasi-halaman.md) | Spesifikasi tiap halaman |
| [04 — Design System](./docs/planning/04-design-system-uiux.md) | Warna resmi, logo, tipografi, tone |
| [05 — Keamanan, Privasi & SEO](./docs/planning/05-keamanan-privasi-seo.md) | Headers, CSP, privasi, SEO |
| [06 — Roadmap & Konten](./docs/planning/06-roadmap-aset-konten.md) | Milestone & checklist aset |
| [07 — Docker & Deployment](./docs/planning/07-docker-deployment.md) | Docker, Nginx, CI/CD |

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui · Zod · konten lokal di `src/data` (tanpa CMS, siap migrasi) · Docker + Nginx.

> Dokumen referensi internal (`docs/referensi/`) sengaja tidak disertakan dalam repositori.
