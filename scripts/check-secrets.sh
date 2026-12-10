#!/usr/bin/env bash
# ============================================================
# EL JARDIN - Control de seguridad del repositorio
# Falla si se intenta versionar el archivo .env o credenciales.
# ============================================================
set -uo pipefail

FAILURES=0

echo "==> Comprobando que .env no este versionado..."
if git ls-files --error-unmatch .env >/dev/null 2>&1; then
    echo "  [FAIL] .env esta dentro del repositorio. Eliminalo del indice con: git rm --cached .env"
    FAILURES=$((FAILURES + 1))
else
    echo "  [OK] .env no esta versionado."
fi

echo "==> Comprobando que .env.example exista..."
if [ -f .env.example ]; then
    echo "  [OK] .env.example presente."
else
    echo "  [FAIL] Falta .env.example."
    FAILURES=$((FAILURES + 1))
fi

echo "==> Buscando credenciales de ejemplo en el codigo versionado..."
PATTERNS='(DB_PASS[[:space:]]*=[[:space:]]*N?.(Jardin!|ElJardin!)|PASSWORD[[:space:]]*=[[:space:]]*N?.Jardin!)'
if git grep -n -I -E "$PATTERNS" -- . ':!*.example' ':!docs/*' ':!README.md' >/dev/null 2>&1; then
    echo "  [FAIL] Se encontraron credenciales reales en archivos versionados:"
    git grep -n -I -E "$PATTERNS" -- . ':!*.example' ':!docs/*' ':!README.md'
    FAILURES=$((FAILURES + 1))
else
    echo "  [OK] No se encontraron credenciales reales."
fi

if [ "$FAILURES" -gt 0 ]; then
    echo "==> RESULTADO: $FAILURES problema(s) de seguridad."
    exit 1
fi

echo "==> RESULTADO: repositorio sin credenciales versionadas."
