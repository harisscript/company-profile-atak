# 07 — Environment Docker & Strategi Deployment

> Tujuan: satu artefak (Docker image) yang **identik** di lokal, staging, dan production, sehingga deploy ke server mana pun (VPS, server on-premise organisasi, atau cloud) cukup `docker compose pull && docker compose up -d`.
> Dokumen ini adalah blueprint — isi file di bawah berupa **kerangka/spesifikasi**, bukan implementasi final.

---

## 1. Keputusan Utama (ADR-006)

| Aspek               | Keputusan                                                                                                                                 | Alasan                                                                                                                  |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Mode build Next.js  | `output: 'standalone'` di `next.config.ts`                                                                                                | Image kecil (hanya file yang dibutuhkan runtime, tanpa `node_modules` penuh)                                            |
| Base image          | `node:24-alpine` (Node 24 LTS), di-pin dengan **digest** `@sha256:…`                                                                      | Kecil, LTS, build reproducible                                                                                          |
| Struktur Dockerfile | **Multi-stage**: `deps` → `builder` → `runner`                                                                                            | Toolchain build tidak ikut ke image final                                                                               |
| User runtime        | Non-root (`nextjs:nodejs`, UID 1001)                                                                                                      | Membatasi dampak bila container tertembus                                                                               |
| Reverse proxy       | **Nginx** di container terpisah                                                                                                           | TLS, kompresi, cache aset statis, dan **kontrol log per path** (`access_log off` untuk `/lapor`, lihat dokumen 05 §3.2) |
| TLS                 | Cloudflare (proxy, mode _Full (strict)_) + Cloudflare Origin Certificate di Nginx. Alternatif tanpa Cloudflare: Let's Encrypt via certbot | Sertifikat end-to-end, IP origin tersembunyi                                                                            |
| Registry            | GitHub Container Registry (GHCR), image private                                                                                           | Terintegrasi dengan GitHub Actions                                                                                      |
| Tag image           | `sha-<git-sha>` (immutable) + `staging` / `production` (pointer)                                                                          | Rollback cukup ganti tag                                                                                                |
| Orkestrasi          | Docker Compose v2 (single host)                                                                                                           | Cukup untuk situs statis-dominan; tidak perlu Kubernetes                                                                |

Konsekuensi: `NEXT_PUBLIC_*` di-_inline_ saat build → image dibangun **per environment** (staging & production punya image berbeda), atau URL situs dibaca di server saja. Rekomendasi: build terpisah per environment di CI.

---

## 2. Struktur File Tambahan

```
company-profile-atak/
├── Dockerfile                     # Multi-stage build aplikasi Next.js
├── .dockerignore
├── compose.yaml                   # Basis: service app + nginx (production-like)
├── compose.dev.yaml               # Override development (hot reload, bind mount)
├── compose.prod.yaml              # Override production (image dari GHCR, resource limit, log rotation)
├── docker/
│   ├── nginx/
│   │   ├── nginx.conf             # Konfigurasi global (worker, gzip, log_format tanpa IP)
│   │   ├── conf.d/
│   │   │   └── site.conf          # Server block: TLS, proxy_pass, cache, aturan /lapor
│   │   └── snippets/
│   │       ├── proxy-params.conf
│   │       └── cloudflare-real-ip.conf  # Hanya untuk rate limit, TIDAK ditulis ke log
│   └── scripts/
│       ├── deploy.sh              # Dipanggil CI via SSH: pull → up → healthcheck → prune
│       └── rollback.sh            # Kembali ke tag sha sebelumnya
├── .env.example                   # Daftar variabel (tanpa nilai rahasia)
└── src/app/api/health/route.ts    # Endpoint healthcheck (GET → 200 "ok", tanpa log)
```

Tambahan ke `.gitignore`: `.env`, `.env.*` (kecuali `.env.example`), `docker/nginx/certs/`.

---

## 3. Dockerfile — Spesifikasi Multi-Stage

```dockerfile
# Kerangka — bukan final
# syntax=docker/dockerfile:1.7
ARG NODE_IMAGE=node:24-alpine@sha256:<digest>

# ---------- Stage 1: deps ----------
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---------- Stage 2: builder ----------
FROM ${NODE_IMAGE} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run validate:content && npm run build

# ---------- Stage 3: runner ----------
FROM ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
```

Catatan:

- `npm run validate:content` di stage builder → image **gagal dibuat** bila data `src/data` rusak (dokumen 02 §10).
- `sharp` untuk `next/image` sudah ikut di output standalone (Next ≥ 15); verifikasi di Fase 1.
- `.next/cache` (image optimization cache) ditulis ke volume terpisah karena filesystem container dijalankan read-only (lihat §5).
- Label OCI (`org.opencontainers.image.source`, `revision`, `created`) ditambahkan via `docker/metadata-action` di CI.

### `.dockerignore`

```
.git
.github
node_modules
.next
docs
tests
*.md
.env*
!.env.example
docker/nginx/certs
coverage
playwright-report
```

---

## 4. Endpoint Healthcheck — `src/app/api/health/route.ts`

- `GET` → `200` dengan body `ok` dan header `Cache-Control: no-store`.
- Tidak membaca header request, tidak menulis log.
- Ditambahkan `export const dynamic = 'force-dynamic'`.
- Nginx **tidak** mengekspos `/api/health` ke publik (`location = /api/health { deny all; }`, healthcheck dilakukan langsung ke container), sehingga tidak bisa dipakai untuk fingerprinting.

---

## 5. Docker Compose

### 5.1 `compose.yaml` (basis)

| Service | Image                               | Port                                   | Catatan                                                                                                                             |
| ------- | ----------------------------------- | -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `app`   | dibangun dari `Dockerfile`          | `3000` (internal saja, tanpa `ports:`) | `read_only: true`, `tmpfs: /tmp`, volume `next-cache:/app/.next/cache`, `cap_drop: [ALL]`, `security_opt: [no-new-privileges:true]` |
| `nginx` | `nginx:1.28-alpine@sha256:<digest>` | `80`, `443`                            | Mount `docker/nginx/*` read-only + sertifikat; `depends_on: app (condition: service_healthy)`                                       |

Network: satu bridge network `web` internal; hanya `nginx` yang membuka port ke host.

### 5.2 `compose.dev.yaml` (lokal)

- Service `app` menjalankan `npm run dev` dengan bind mount source (`./:/app` + volume anonim untuk `node_modules`), port `3000:3000`.
- Nginx opsional (profile `proxy`) untuk menguji header & aturan `/lapor` secara lokal dengan sertifikat self-signed (`mkcert`).
- Pemakaian: `docker compose -f compose.yaml -f compose.dev.yaml up`.
- Developer tetap boleh `npm run dev` tanpa Docker — Docker dev bersifat opsional, Docker prod wajib.

### 5.3 `compose.prod.yaml` (server)

- `app.image: ghcr.io/<org>/attack-web:${IMAGE_TAG}` (tidak ada `build:` di server).
- `restart: unless-stopped` untuk semua service.
- Resource limit: `app` 512 MB RAM / 1 CPU; `nginx` 128 MB.
- Logging driver `json-file` dengan `max-size: 10m`, `max-file: 3` (rotasi; retensi pendek).
- Pemakaian di server: `IMAGE_TAG=sha-abc123 docker compose -f compose.yaml -f compose.prod.yaml up -d`.

---

## 6. Konfigurasi Nginx

### 6.1 Logging privasi (wajib)

- `log_format privacy '$time_iso8601 "$request_method $uri" $status $body_bytes_sent $request_time';` → **tanpa** `$remote_addr`, `$http_user_agent`, `$http_referer`, dan memakai `$uri` (tanpa query string).
- `location /lapor { access_log off; ... }` — tidak ada jejak apa pun untuk area Lapor Penyalahgunaan.
- `error_log` level `warn` (level lebih rendah dapat memuat IP klien).

### 6.2 Header & proxy

- **Security headers tetap disetel oleh Next.js** (`next.config.ts` & `proxy.ts`, dokumen 05). Nginx **tidak** menambahkan CSP/HSTS ganda — cukup `server_tokens off;` dan `proxy_hide_header X-Powered-By;`.
- `proxy_pass http://app:3000;` dengan `proxy_http_version 1.1`, `X-Forwarded-Proto`, `Host`.
- **Tidak** meneruskan `X-Forwarded-For`/IP asli ke aplikasi untuk `/lapor` (`proxy_set_header X-Forwarded-For "";` dan `X-Real-IP ""`).

### 6.3 Performa

- `gzip on` (+ `brotli` bila modul tersedia) untuk HTML/CSS/JS/JSON/SVG.
- `/_next/static/` → `Cache-Control: public, max-age=31536000, immutable` (file ber-hash).
- `/documents/` → `max-age=86400`.
- `/lapor` → `proxy_no_cache 1; proxy_cache_bypass 1;` (selaras `no-store`).

### 6.4 Proteksi dasar

- Redirect HTTP → HTTPS (301).
- `client_max_body_size 1m` (fase 1 tidak ada upload).
- `limit_req_zone` ringan untuk semua path (mis. 20 r/s per IP, burst 40) — IP hanya dipakai di memori untuk rate limit, **tidak** ditulis ke log.
- Bila di belakang Cloudflare: firewall host hanya mengizinkan port 443 dari rentang IP Cloudflare (UFW/iptables), sehingga origin tidak bisa diakses langsung.

---

## 7. Variabel Environment

| Variabel                    | Waktu     | Contoh                       | Keterangan                            |
| --------------------------- | --------- | ---------------------------- | ------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | **build** | `https://attack.or.id`       | Dipakai metadata, sitemap, canonical  |
| `NEXT_PUBLIC_ANALYTICS_URL` | build     | `https://stats.attack.or.id` | Opsional; kosong = analytics nonaktif |
| `NEXT_PUBLIC_ANALYTICS_ID`  | build     | `xxxx`                       | Opsional                              |
| `IMAGE_TAG`                 | deploy    | `sha-1a2b3c4`                | Dibaca compose di server              |
| `PORT` / `HOSTNAME`         | runtime   | `3000` / `0.0.0.0`           | Sudah diset di Dockerfile             |

- Fase 1 tidak memiliki secret runtime (tidak ada database/API key) — permukaan serangan minimal.
- Secret CI (SSH key deploy, token GHCR) disimpan di GitHub Environments (`staging`, `production`) dengan _required reviewers_ untuk production.
- File `.env` di server: permission `600`, dimiliki user deploy.

---

## 8. Pipeline CI/CD (GitHub Actions)

```
push ke main ──► [CI] lint · typecheck · validate:content · test · build
                        │
                        ▼
                 [Image] docker buildx (cache GHA) → scan Trivy (gagal bila CRITICAL/HIGH)
                        │ push ghcr.io/<org>/attack-web:sha-<sha>
                        ▼
                 [Deploy staging] SSH → deploy.sh sha-<sha> → healthcheck → smoke test Playwright
                        │
            tag v*.*.* / approval manual
                        ▼
                 [Deploy production] SSH → deploy.sh sha-<sha> → healthcheck → verifikasi header
```

### `docker/scripts/deploy.sh` (alur)

1. `docker login ghcr.io` (token read-only).
2. `docker compose ... pull app`.
3. Simpan tag yang sedang berjalan ke `.previous_tag`.
4. `IMAGE_TAG=<baru> docker compose ... up -d --no-deps app`.
5. Tunggu status `healthy` (timeout 60 detik) → gagal = jalankan `rollback.sh` otomatis.
6. `nginx -s reload` bila konfigurasi berubah.
7. `docker image prune -f --filter "until=168h"` (simpan image 7 hari terakhir untuk rollback).

Downtime: beberapa detik saat container `app` diganti — diterima untuk fase 1. Bila perlu zero-downtime: pola blue-green (dua service `app_blue`/`app_green`, Nginx upstream dialihkan) masuk backlog.

### Rollback

`rollback.sh` membaca `.previous_tag` atau menerima tag eksplisit → `up -d` → healthcheck. Target waktu rollback < 2 menit.

**Implementasi (Desember 2026):** `docker/scripts/deploy.sh` & `rollback.sh`, `.github/workflows/deploy.yml` (dipanggil `ci.yml`: staging → production, aktif bila `vars.DEPLOY_ENABLED=true`). Perbedaan dari kerangka di atas: image dijalankan dengan **referensi digest** (`APP_IMAGE=repo:tag@sha256:…` di `.env`, bukan `IMAGE_TAG`); tag `<env>-sha-<12 char>` + pointer `<env>`; token GHCR dibaca dari file `.ghcr-token` (600) di server; deploy menolak referensi tanpa digest atau dari registry lain. Base image `node` & `nginx` di-pin digest, diperbarui Dependabot. Panduan operasional: `docs/operasional/runbook-deploy.md`.
---

## 9. Persiapan Server (Checklist)

- [ ] VPS minimal 2 vCPU / 2 GB RAM / 40 GB SSD, lokasi Indonesia/Singapura (pertimbangkan yurisdiksi untuk privasi)
- [ ] OS: Ubuntu Server 24.04 LTS / Debian 12, _unattended-upgrades_ aktif
- [ ] User `deploy` non-root (anggota grup `docker`), login SSH key-only, `PermitRootLogin no`, `PasswordAuthentication no`
- [ ] Firewall UFW: 22 (dibatasi IP admin/CI atau via Tailscale), 80/443 (dari Cloudflare saja bila memakai proxy)
- [ ] `fail2ban` untuk SSH
- [ ] Docker Engine + Compose plugin dari repo resmi Docker; `live-restore: true` dan log rotation default di `/etc/docker/daemon.json`
- [ ] Direktori aplikasi `/opt/attack-web` berisi `compose*.yaml`, `docker/`, `.env` (tanpa source code)
- [ ] Sertifikat Cloudflare Origin / Let's Encrypt di `/opt/attack-web/docker/nginx/certs` (permission 600)
- [ ] Monitoring uptime eksternal + alert disk/RAM (mis. Netdata lokal tanpa cloud, atau Uptime Kuma)
- [ ] Backup: cukup konfigurasi server & `.env` (konten ada di Git, image di GHCR)
- [ ] Syslog/journald host: retensi pendek, tidak meneruskan ke layanan log pihak ketiga

---

## 10. Pengujian & Acceptance Criteria

- [ ] `docker build` sukses dari clean clone; ukuran image `runner` < 200 MB.
- [ ] Container berjalan sebagai UID 1001 (`docker exec app id`), filesystem read-only tidak menyebabkan error (cek optimisasi gambar ke volume cache).
- [ ] `docker compose up` lokal (profile proxy) → semua route 200, slug tidak dikenal 404.
- [ ] Header dari balik Nginx identik dengan yang didefinisikan Next.js (tidak ganda, `X-Powered-By` & versi Nginx tidak muncul).
- [ ] Akses `/lapor` → **tidak ada baris** di access log Nginx maupun log container `app`.
- [ ] Access log halaman lain tidak memuat IP, user-agent, referer, atau query string.
- [ ] `/api/health` tidak dapat diakses dari luar (403/404 via Nginx).
- [ ] Trivy scan: 0 CRITICAL/HIGH yang dapat diperbaiki.
- [ ] Simulasi deploy gagal (healthcheck merah) → rollback otomatis berhasil.
- [ ] securityheaders.com & SSL Labs tetap A+ setelah lewat Nginx + Cloudflare.

---

## 11. Integrasi ke Roadmap

| Fase             | Tugas Docker                                                                                                                                                                                                                     |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Fase 0**       | Keputusan server (VPS vs on-premise), lokasi, akses; siapkan akun GHCR                                                                                                                                                           |
| **Fase 1**       | `output: 'standalone'`, Dockerfile, `.dockerignore`, `compose.yaml` + `compose.dev.yaml`, endpoint health; CI build image + Trivy                                                                                                |
| **Fase 4**       | Provision server staging & production (§9), `compose.prod.yaml`, Nginx (termasuk `/lapor`: log off, tanpa forward IP) + verifikasi log, `deploy.sh`/`rollback.sh`, pipeline deploy, uji rollback → **R1 Proof Ready** di staging |
| **Fase 5**       | Deploy production via pipeline → **R2 Public Launch**; dokumentasi runbook (deploy, rollback, rotasi sertifikat, update OS)                                                                                                      |
| **Pasca-launch** | Container Umami (bila belum), monitoring uptime, backup konfigurasi                                                                                                                                                              |
| **Backlog**      | Blue-green zero-downtime; container **Umami** analytics (bila belum); container database untuk form internal (saat menggantikan form eksternal)                                                                                  |
