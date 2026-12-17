#!/usr/bin/env bash
# Run the HAX CLI (@haxtheweb/create) from main, backed by haxcms-nodejs main,
# instead of the npm release. Bridge for static builds that need platform
# changes not yet published to npm (the network-bar plugin,
# https://github.com/haxtheweb/issues/issues/3535). Once a release that has
# them is on npm, go back to `npx --yes @haxtheweb/create ...` and delete this file.
#
# Usage: bash scripts/hax-from-main.sh site site:build-static --root . ...
set -euo pipefail

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

fetch() {
  # $1 repo name, $2 folder
  if command -v git >/dev/null 2>&1; then
    git clone -q --depth 1 "https://github.com/haxtheweb/$1" "$2"
  else
    mkdir -p "$2"
    curl -fsSL "https://codeload.github.com/haxtheweb/$1/tar.gz/refs/heads/main" |
      tar -xz -C "$2" --strip-components=1
  fi
}

build() {
  # $1 folder: install with dev dependencies (babel) and build dist/
  (
    cd "$1"
    if [ -f yarn.lock ] && command -v yarn >/dev/null 2>&1; then
      yarn install --frozen-lockfile --ignore-scripts --silent --non-interactive
    else
      npm install --ignore-scripts --no-audit --no-fund --loglevel=error
    fi
    npm run build --silent
  )
}

fetch haxcms-nodejs "$WORK/haxcms-nodejs"
fetch create "$WORK/create"
build "$WORK/haxcms-nodejs"
build "$WORK/create"

# the CLI renders pages with the backend it depends on: use main's
rm -rf "$WORK/create/node_modules/@haxtheweb/haxcms-nodejs"
ln -s "$WORK/haxcms-nodejs" "$WORK/create/node_modules/@haxtheweb/haxcms-nodejs"

echo "hax-from-main: create $(git -C "$WORK/create" rev-parse --short HEAD 2>/dev/null || echo main), haxcms-nodejs $(git -C "$WORK/haxcms-nodejs" rev-parse --short HEAD 2>/dev/null || echo main)"
node "$WORK/create/dist/create.js" "$@"
