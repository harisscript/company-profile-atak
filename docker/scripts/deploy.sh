#!/usr/bin/env bash
# Deploy image aplikasi ke server — docs/planning/07-docker-deployment.md §8.
#
#   docker/scripts/deploy.sh ghcr.io/harisscript/company-profile-atak:production-sha-1a2b3c4@sha256:<digest>
#
# Alur: kunci (flock) → pull → simpan image lama → ganti APP_IMAGE di .env → up app →
#       tunggu healthy (+ cek lewat Nginx) → gagal = rollback otomatis → reload Nginx bila
#       konfigurasinya berubah → prune image > 7 hari.
# Dijalankan dari direktori aplikasi di server (default /opt/attack-web) oleh user `deploy`.
# Tidak menulis IP/log pengunjung apa pun; riwayat deploy hanya berisi waktu & referensi image.
set -euo pipefail

APP_DIR="${APP_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
ALLOWED_REPO="${ALLOWED_REPO:-ghcr.io/harisscript/company-profile-atak}"
HEALTH_TIMEOUT="${HEALTH_TIMEOUT:-60}"
SKIP_HTTP_CHECK="${SKIP_HTTP_CHECK:-0}"
COMPOSE=(docker compose -f compose.yaml -f compose.prod.yaml)

log() { printf '[deploy %s] %s\n' "$(date -u +%H:%M:%S)" "$*"; }
die() { log "GAGAL: $*"; exit 1; }

NEW_IMAGE="${1:-}"
[[ -n "$NEW_IMAGE" ]] || die "pemakaian: deploy.sh <repo:tag@sha256:digest>"
# Hanya referensi immutable dari repo resmi (mencegah deploy tag bergerak / registry lain)
re="^${ALLOWED_REPO//./\\.}:[A-Za-z0-9._-]+@sha256:[a-f0-9]{64}$"
[[ "$NEW_IMAGE" =~ $re ]] || die "referensi image tidak valid: $NEW_IMAGE"

cd "$APP_DIR"
[[ -f .env ]] || die ".env tidak ditemukan di $APP_DIR (salin dari .env.example)"

# Satu deploy dalam satu waktu
if command -v flock >/dev/null 2>&1; then
  exec 9>"$APP_DIR/.deploy.lock"
  flock -n 9 || die "deploy lain sedang berjalan"
fi

env_get() { grep -E "^$1=" .env | tail -n1 | cut -d= -f2- || true; }
env_set() {
  local key=$1 val=$2 tmp
  tmp=$(mktemp "$APP_DIR/.env.XXXXXX")
  grep -vE "^$key=" .env >"$tmp" || true
  printf '%s=%s\n' "$key" "$val" >>"$tmp"
  chmod 600 "$tmp"
  mv "$tmp" .env
}

wait_healthy() {
  local cid i status=starting
  cid=$("${COMPOSE[@]}" ps -q app)
  [[ -n "$cid" ]] || return 1
  for ((i = 0; i < HEALTH_TIMEOUT; i += 2)); do
    status=$(docker inspect -f '{{.State.Health.Status}}' "$cid" 2>/dev/null || echo missing)
    case "$status" in
      healthy) break ;;
      unhealthy | missing) log "status container: $status"; return 1 ;;
    esac
    sleep 2
  done
  [[ "$status" == healthy ]] || { log "timeout ${HEALTH_TIMEOUT}s menunggu healthy"; return 1; }
  # Cek ujung-ke-ujung lewat Nginx (TLS origin, -k karena sertifikat Cloudflare Origin)
  if [[ "$SKIP_HTTP_CHECK" != 1 ]]; then
    "${COMPOSE[@]}" up -d nginx >/dev/null
    curl -fsSk -o /dev/null --max-time 10 https://127.0.0.1/ || { log "Nginx → app tidak merespons 200"; return 1; }
  fi
}

start_app() {
  env_set APP_IMAGE "$1"
  "${COMPOSE[@]}" up -d --no-deps app
}

# Login GHCR (token read-only di file 600, tidak pernah lewat argumen/riwayat shell)
if [[ -f .ghcr-token ]]; then
  docker login ghcr.io -u "$(env_get GHCR_USER)" --password-stdin <.ghcr-token >/dev/null
fi

CURRENT_IMAGE=$(env_get APP_IMAGE)
log "image sekarang: ${CURRENT_IMAGE:-<belum ada>}"
log "image baru    : $NEW_IMAGE"

docker pull -q "$NEW_IMAGE" >/dev/null
start_app "$NEW_IMAGE"

if ! wait_healthy; then
  if [[ -n "$CURRENT_IMAGE" && "$CURRENT_IMAGE" != "$NEW_IMAGE" ]]; then
    log "healthcheck gagal → rollback otomatis ke $CURRENT_IMAGE"
    start_app "$CURRENT_IMAGE"
    wait_healthy || die "rollback juga gagal — periksa server secara manual"
    printf '%s rollback-otomatis %s -> %s\n' "$(date -u +%FT%TZ)" "$NEW_IMAGE" "$CURRENT_IMAGE" >>.deploy-history
    die "deploy $NEW_IMAGE dibatalkan; situs kembali ke versi sebelumnya"
  fi
  die "healthcheck gagal dan tidak ada versi sebelumnya untuk rollback"
fi

if [[ -n "$CURRENT_IMAGE" && "$CURRENT_IMAGE" != "$NEW_IMAGE" ]]; then
  printf '%s\n' "$CURRENT_IMAGE" >.previous_image
fi
printf '%s deploy %s\n' "$(date -u +%FT%TZ)" "$NEW_IMAGE" >>.deploy-history

# Reload Nginx hanya bila konfigurasinya berubah sejak deploy terakhir
NGINX_SUM=$(find docker/nginx -type f ! -path '*/certs/*' -print0 | sort -z | xargs -0 cat | sha256sum | cut -d' ' -f1)
if [[ "$NGINX_SUM" != "$(cat .nginx-config.sha 2>/dev/null || true)" ]]; then
  "${COMPOSE[@]}" up -d nginx >/dev/null
  "${COMPOSE[@]}" exec -T nginx nginx -t
  "${COMPOSE[@]}" exec -T nginx nginx -s reload
  printf '%s\n' "$NGINX_SUM" >.nginx-config.sha
  log "konfigurasi Nginx berubah → reload"
fi

# Simpan image 7 hari terakhir untuk rollback cepat (image lebih lama tetap ada di GHCR)
docker image prune -af --filter "until=168h" >/dev/null || true
log "SELESAI: $NEW_IMAGE berjalan & sehat"
