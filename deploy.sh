#!/bin/bash
# Deploys the latest code from GitHub. The live site keeps running while the new version builds,
# and if the build fails the old version simply stays up.
set -euo pipefail

APP_DIR="/var/www/perfactworks"
APP_NAME="perfactworks"
BRANCH="main"

main() {
  cd "$APP_DIR"

  echo "1/5 Getting the latest code"
  git fetch origin
  git reset --hard "origin/$BRANCH"

  echo "2/5 Installing packages"
  npm ci --include=dev

  echo "3/5 Building (the live site is still running)"
  rm -rf .next-new
  NEXT_BUILD_DIR=.next-new npm run build
  # Keep the previous version's files so visitors with a page already open do not hit errors
  [ -d .next/static ] && cp -rn .next/static/. .next-new/static/ || true
  chmod -R 755 .next-new public

  echo "4/5 Switching to the new version"
  rm -rf .next-old
  [ -d .next ] && mv .next .next-old
  mv .next-new .next
  pm2 reload "$APP_NAME" --update-env || pm2 start ecosystem.config.js
  pm2 save

  echo "5/5 Checking the site"
  sleep 4
  if curl -fsS -o /dev/null http://127.0.0.1:3000/; then
    git checkout -- tsconfig.json 2>/dev/null || true
    echo "Done. Live at https://perfactworks.com"
  else
    echo "The new version did not start. Putting the old one back."
    rm -rf .next && mv .next-old .next
    pm2 reload "$APP_NAME"
    exit 1
  fi
}

main "$@"
