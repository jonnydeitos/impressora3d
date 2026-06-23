#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/impressora3d}"
BRANCH="${BRANCH:-main}"

echo "==> Deploy impressora3d em ${APP_DIR} (branch: ${BRANCH})"

cd "${APP_DIR}"

echo "==> Atualizando código..."
git fetch origin
git checkout "${BRANCH}"
git pull origin "${BRANCH}"

echo "==> Instalando dependências..."
npm run install:all

echo "==> Build de produção..."
npm run build

echo "==> Reiniciando PM2..."
pm2 reload deploy/ecosystem.config.cjs --update-env || pm2 start deploy/ecosystem.config.cjs

echo "==> Deploy concluído."
pm2 status impressora3d
