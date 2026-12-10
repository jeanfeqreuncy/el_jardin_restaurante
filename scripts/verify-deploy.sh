#!/usr/bin/env bash
# ============================================================
# EL JARDIN - Verificacion post-despliegue
# Uso: bash scripts/verify-deploy.sh [URL_BASE]
# Ejemplo: bash scripts/verify-deploy.sh http://localhost:8080
# ============================================================
set -uo pipefail

BASE_URL="${1:-http://localhost:${APP_PORT:-8080}}"
BASE_URL="${BASE_URL%/}"
FAILURES=0

echo "==> Verificando despliegue en: $BASE_URL"

check() {
    local path="$1"
    local expected="$2"
    local code
    code="$(curl -s -o /dev/null -m 10 -w '%{http_code}' "$BASE_URL$path" || echo '000')"
    if [ "$code" = "$expected" ]; then
        echo "  [OK]   $path -> $code"
    else
        echo "  [FAIL] $path -> $code (se esperaba $expected)"
        FAILURES=$((FAILURES + 1))
    fi
}

echo "==> Paginas publicas"
check "/" "200"
check "/index.php" "200"
check "/carta.php" "200"
check "/experiencias.php" "200"
check "/reservas.php" "200"
check "/contacto.php" "200"
check "/login.php" "200"

echo "==> Estado de la aplicacion y base de datos"
HEALTH_BODY="$(curl -s -m 10 "$BASE_URL/health.php" || true)"
echo "$HEALTH_BODY"
if ! echo "$HEALTH_BODY" | grep -q '"base_datos": "ok"'; then
    echo "  [FAIL] health.php no reporta la base de datos como 'ok'"
    FAILURES=$((FAILURES + 1))
fi

if command -v docker >/dev/null 2>&1; then
    echo "==> Contenedores"
    docker compose ps || true
fi

if [ "$FAILURES" -gt 0 ]; then
    echo "==> RESULTADO: $FAILURES verificacion(es) fallida(s)."
    echo "    Revisa los logs con: docker compose logs --tail=100"
    exit 1
fi

echo "==> RESULTADO: despliegue operativo."
