# Runbook Deploy & Rollback — ATTACK Web

> Untuk pengelola server/teknis. Rujukan desain: `docs/planning/07-docker-deployment.md`.
> Status: pipeline siap, **belum aktif** — menunggu VPS, domain, dan akses dari ATTACK.

## Gambaran singkat

```
push ke main / jadwal harian 00.00 WIB / tombol "Run workflow"
  → CI: lint · typecheck · test · build · audit e2e · Trivy
  → staging   : build image (URL staging) → push GHCR → deploy SSH → cek header → smoke test
  → production: build image (URL produksi) → push GHCR → deploy SSH → cek header
```

Server hanya menyimpan konfigurasi (`compose*.yaml`, `docker/`, `.env`) — **tanpa source code**.
Image dijalankan berdasarkan **digest** (`repo:tag@sha256:…`), jadi yang berjalan selalu persis
image yang sudah dites & dipindai.

## 1. Persiapan satu kali

### 1.1 Server (staging & production, masing-masing)

Ikuti checklist `07-docker-deployment.md` §9 (user `deploy`, SSH key-only, UFW, Docker + Compose), lalu:

```bash
sudo install -d -o deploy -g deploy -m 750 /opt/attack-web
# sebagai user deploy:
cd /opt/attack-web
# .env WAJIB ada sebelum deploy pertama (APP_IMAGE diisi otomatis oleh deploy.sh)
printf 'GHCR_USER=%s\n' '<akun-github-pembaca>' > .env && chmod 600 .env
printf '%s' '<PAT read:packages>' > .ghcr-token && chmod 600 .ghcr-token
install -d -m 700 docker/nginx/certs            # origin.pem & origin.key (Cloudflare Origin Cert)
```

- Token GHCR: _fine-grained/classic PAT_ dengan scope **read:packages saja**.
- Ganti `server_name _` di `docker/nginx/conf.d/site.conf` dengan domain resmi (TODO R1).

### 1.2 GitHub

1. **Settings → Environments** → buat `staging` dan `production`.
   - Variables: `NEXT_PUBLIC_SITE_URL` (wajib), `NEXT_PUBLIC_ANALYTICS_URL`, `NEXT_PUBLIC_ANALYTICS_ID`,
     `DEPLOY_PATH` (opsional, default `/opt/attack-web`).
   - Secrets: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY` (private key ed25519 khusus deploy),
     `DEPLOY_KNOWN_HOSTS` (`ssh-keyscan -t ed25519 <host>` — cocokkan sidik jarinya dengan server).
   - `production` → _Deployment branches_: hanya `main`. Lihat catatan persetujuan di §4.
2. **Settings → Secrets and variables → Actions → Variables** (tingkat repo): `DEPLOY_ENABLED=true`.
3. Paket GHCR `company-profile-atak` tetap **private**.

## 2. Operasi rutin

| Kebutuhan                                 | Cara                                               |
| ----------------------------------------- | -------------------------------------------------- |
| Rilis perubahan                           | Merge ke `main` → otomatis staging lalu production |
| Rebuild harian (status kegiatan/kampanye) | Otomatis 00.00 WIB                                 |
| Deploy ulang manual                       | Actions → CI → _Run workflow_ (branch `main`)      |
| Lihat image yang berjalan                 | Server: `grep APP_IMAGE /opt/attack-web/.env`      |
| Riwayat deploy                            | Server: `cat /opt/attack-web/.deploy-history`      |

## 3. Rollback

- **Otomatis:** bila container baru tidak sehat dalam 60 detik atau Nginx tidak merespons 200,
  `deploy.sh` mengembalikan image sebelumnya dan job CI ditandai gagal.
- **Manual** (di server, < 2 menit):
  ```bash
  /opt/attack-web/docker/scripts/rollback.sh                 # ke versi sebelum deploy terakhir
  /opt/attack-web/docker/scripts/rollback.sh '<repo:tag@sha256:…>'  # ke versi tertentu (.deploy-history)
  ```
  Menjalankan `rollback.sh` dua kali berturut-turut = kembali ke versi semula.
- Setelah rollback manual, deploy berikutnya dari CI akan menimpa — perbaiki dulu penyebabnya di `main`.

## 4. Catatan keputusan

- **Persetujuan production:** jadwal harian ikut men-deploy production agar status kegiatan akurat.
  Bila _required reviewers_ diaktifkan di environment `production`, setiap deploy (termasuk harian)
  menunggu klik persetujuan. Rekomendasi: batasi ke branch `main` (yang sudah wajib review PR) tanpa
  reviewer tambahan — atau aktifkan reviewer dan terima bahwa rebuild harian butuh persetujuan.
- Image dasar (`node`, `nginx`) di-pin dengan digest; Dependabot membuka PR mingguan untuk pembaruannya.
- Log: `deploy.sh` tidak mencatat data pengunjung; `.deploy-history` hanya waktu & referensi image.
