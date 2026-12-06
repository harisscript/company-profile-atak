#!/usr/bin/env bash
# Rollback — docs/planning/07-docker-deployment.md §8. Target < 2 menit.
#
#   docker/scripts/rollback.sh                    # kembali ke image sebelum deploy terakhir
#   docker/scripts/rollback.sh <repo:tag@sha256:…> # kembali ke image tertentu (lihat .deploy-history)
#
# Memakai jalur yang sama dengan deploy.sh (pull, healthcheck, rollback otomatis bila gagal).
set -euo pipefail

APP_DIR="${APP_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
TARGET="${1:-}"
if [[ -z "$TARGET" ]]; then
  [[ -s "$APP_DIR/.previous_image" ]] || {
    echo "[rollback] tidak ada .previous_image — sebutkan image dari $APP_DIR/.deploy-history" >&2
    exit 1
  }
  TARGET=$(cat "$APP_DIR/.previous_image")
fi
echo "[rollback] target: $TARGET"
exec "$(dirname "${BASH_SOURCE[0]}")/deploy.sh" "$TARGET"
