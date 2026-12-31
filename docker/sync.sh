#!/bin/bash
# Kéo repo về, build lại khi có commit mới, rồi đổi symlink sang bản mới.
# Build lỗi thì website giữ nguyên bản đang chạy.
#
#   $SITE_DIR/releases/<commit>/   từng bản build
#   $SITE_DIR/current              symlink nginx đang phục vụ
set -uo pipefail

REPO_URL="${REPO_URL:-https://github.com/akademy-dev/isotopelabs.git}"
BRANCH="${BRANCH:-main}"
INTERVAL="${INTERVAL:-60}"
RETRY_AFTER="${RETRY_AFTER:-600}"
SITE_DIR="${SITE_DIR:-/site}"
SOURCE_DIR="${SOURCE_DIR:-/app}"
KEEP="${KEEP:-3}"

log() { echo "$(date -u +%FT%TZ) $*"; }

activate() {
  ln -sfn "releases/$1" "$SITE_DIR/current.new" && mv -Tf "$SITE_DIR/current.new" "$SITE_DIR/current"
}

# Đưa bản build sẵn trong image lên trước, để pod phục vụ được ngay cả khi GitHub không truy cập được.
seed() {
  mkdir -p "$SITE_DIR/releases"
  [ -e "$SITE_DIR/current/index.html" ] && return 0
  rm -rf "$SITE_DIR/releases/image"
  cp -r "$SOURCE_DIR/dist" "$SITE_DIR/releases/image" && activate image && log "Đang phục vụ bản có sẵn trong image"
}

build() {
  local sha="$1" out="$SITE_DIR/releases/.build"
  local before after
  before="$(sha256sum package-lock.json)"
  # Trả thư mục nguồn về đúng commit; node_modules nằm trong .gitignore nên được giữ lại.
  git reset --quiet --hard "$sha" && git clean -qfd || return 1
  after="$(sha256sum package-lock.json)"
  if [ "$before" != "$after" ] || [ -e node_modules/.stale ]; then
    log "package-lock.json đổi, cài lại dependency"
    mkdir -p node_modules && touch node_modules/.stale
    npm ci --no-audit --no-fund || return 1
  fi
  # Build ngay trong thư mục nguồn: Astro không ghi thẳng sang ổ đĩa khác được (EXDEV).
  rm -rf dist "$out"
  GIT_SHA="$sha" npm run build || return 1
  [ -s dist/index.html ] || return 1
  cp -r dist "$out" || return 1
  rm -rf "$SITE_DIR/releases/$sha"
  mv "$out" "$SITE_DIR/releases/$sha" && activate "$sha"
}

prune() {
  local live
  live="$(basename "$(readlink "$SITE_DIR/current")")"
  ls -1t "$SITE_DIR/releases" | grep -vx "$live" | tail -n "+$KEEP" | while read -r old; do
    rm -rf "${SITE_DIR:?}/releases/$old"
  done
}

main() {
  seed
  [ "${1:-}" = "seed" ] && return 0

  cd "$SOURCE_DIR" || exit 1
  git init --quiet --initial-branch="$BRANCH" 2>/dev/null
  git remote add origin "$REPO_URL" 2>/dev/null || git remote set-url origin "$REPO_URL"

  local failed="" failed_at=0 sha live
  while true; do
    if git fetch --quiet --depth 1 origin "$BRANCH"; then
      sha="$(git rev-parse FETCH_HEAD)"
      live="$(basename "$(readlink "$SITE_DIR/current")")"
      # Commit đã build lỗi thì đợi RETRY_AFTER giây mới thử lại.
      if [ "$sha" != "$live" ] && { [ "$sha" != "$failed" ] || [ $((SECONDS - failed_at)) -ge "$RETRY_AFTER" ]; }; then
        log "Build $sha"
        if build "$sha"; then
          failed=""
          prune
          log "Đã lên $sha"
        else
          failed="$sha"
          failed_at=$SECONDS
          log "Build $sha lỗi, giữ nguyên bản $live"
        fi
      fi
    else
      log "Không kéo được repo, thử lại sau ${INTERVAL}s"
    fi
    touch /tmp/alive
    sleep "$INTERVAL" &
    wait $!
  done
}

trap 'exit 0' TERM INT
main "$@"
