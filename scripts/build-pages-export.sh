#!/usr/bin/env bash
# Build the GitHub Pages static export of the Aevum Invoices web app.
#
# What it does:
#   1. Parks the server API routes (kit/web/src/app/api -> src/app/_api-parked)
#      for the duration of the build — a static export cannot contain route
#      handlers — and ALWAYS puts them back afterwards. No source is deleted
#      or changed; the folder name alone takes the routes out of the router.
#   2. Builds with NEXT_PUBLIC_STATIC_EXPORT=on (output: "export", see
#      kit/web/next.config.ts) and NEXT_PUBLIC_GASLESS=off (the relayer is a
#      server component; the static demo runs Standard mode only).
#   3. Copies the result to ~/workspace/aevum-qday/pages-export/ with a
#      .nojekyll file (GitHub Pages must not run Jekyll over _next/).
#
# Caller-provided env, baked into the bundle at build time:
#   NEXT_PUBLIC_CHECKOUT_AEVUM      deployed Checkout address (REQUIRED for a
#                                   live demo; leave unset for a shell build)
#   NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM  block the Checkout was deployed in
#   NEXT_PUBLIC_BASE_PATH           e.g. /aevum-invoices on a project site;
#                                   empty for a user site / custom domain root
#   NEXT_PUBLIC_REPO_URL            public repo URL for the Docs page links
#
# Usage:  scripts/build-pages-export.sh
#         NEXT_PUBLIC_CHECKOUT_AEVUM=0x… scripts/build-pages-export.sh
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEB="$PROJECT_ROOT/kit/web"
OUT_DIR="$PROJECT_ROOT/pages-export"

# On this sandbox VM, Google Fonts (next/font) and the Aevum RPC are only
# reachable through the egress proxy. Pre-set env wins, so this is a no-op
# on a normal machine.
export HTTPS_PROXY="${HTTPS_PROXY:-http://198.19.0.1:3128}"
export HTTP_PROXY="${HTTP_PROXY:-http://198.19.0.1:3128}"

export NEXT_PUBLIC_STATIC_EXPORT=on
export NEXT_PUBLIC_GASLESS=off
export NEXT_PUBLIC_NETWORKS=aevum
# Neutralise the local-fork values in web/.env.local: the public demo is
# Aevum-testnet only. (Shell env takes precedence over .env files in Next.)
export NEXT_PUBLIC_CHECKOUT_FORK=
export NEXT_PUBLIC_CHECKOUT_LOCAL=
export NEXT_PUBLIC_DEPLOY_BLOCK_FORK=

API_DIR="$WEB/src/app/api"
PARKED_DIR="$WEB/src/app/_api-parked"
restore_api() {
  if [ -d "$PARKED_DIR" ]; then mv "$PARKED_DIR" "$API_DIR"; fi
}
trap restore_api EXIT

if [ -d "$API_DIR" ]; then mv "$API_DIR" "$PARKED_DIR"; fi

cd "$WEB"
# Stale generated route types in .next would still point at the parked API
# routes and fail the build's type check; a clean .next avoids that.
rm -rf .next
./node_modules/.bin/next build

restore_api
trap - EXIT

touch out/.nojekyll
mkdir -p "$OUT_DIR"
# Replace the previous export, but keep the build notes that live next to it.
find "$OUT_DIR" -mindepth 1 -maxdepth 1 ! -name 'BUILD.md' -exec rm -rf {} +
cp -r out/. "$OUT_DIR"/

echo "Static export written to $OUT_DIR"
