#!/usr/bin/env bash
# ============================================================
# EL JARDIN - Inicializacion de la base de datos en Docker
# Ejecuta database.sql y crea el login/usuario de la aplicacion.
# Es idempotente: se puede ejecutar varias veces sin romper nada.
# ============================================================
set -euo pipefail

DB_HOST="${DB_HOST:-db}"
DB_NAME="${DB_NAME:-el_jardin_restaurante}"
DB_USER="${DB_USER:-eljardin_app}"
DB_PASS="${DB_PASS:?DB_PASS no esta definido}"
MSSQL_SA_PASSWORD="${MSSQL_SA_PASSWORD:?MSSQL_SA_PASSWORD no esta definido}"

SQLCMD=""
for candidate in /opt/mssql-tools18/bin/sqlcmd /opt/mssql-tools/bin/sqlcmd; do
    if [ -x "$candidate" ]; then
        SQLCMD="$candidate"
        break
    fi
done

if [ -z "$SQLCMD" ]; then
    echo "ERROR: no se encontro sqlcmd en la imagen de SQL Server." >&2
    exit 1
fi

echo "==> Esperando a SQL Server ($DB_HOST)..."
ready="no"
for _ in $(seq 1 60); do
    if "$SQLCMD" -S "$DB_HOST" -U sa -P "$MSSQL_SA_PASSWORD" -C -b -Q "SELECT 1" >/dev/null 2>&1; then
        ready="si"
        break
    fi
    sleep 2
done

if [ "$ready" != "si" ]; then
    echo "ERROR: SQL Server no respondio a tiempo." >&2
    exit 1
fi

echo "==> Creando base de datos, tablas e indices (database.sql)..."
"$SQLCMD" -S "$DB_HOST" -U sa -P "$MSSQL_SA_PASSWORD" -C -b -i /scripts/database.sql

# Escapado de comillas simples para literales T-SQL
USER_ESC="${DB_USER//\'/\'\'}"
PASS_ESC="${DB_PASS//\'/\'\'}"

echo "==> Configurando login de aplicacion ($DB_USER)..."
"$SQLCMD" -S "$DB_HOST" -U sa -P "$MSSQL_SA_PASSWORD" -C -b -Q "
IF SUSER_ID(N'$USER_ESC') IS NULL
    CREATE LOGIN [$USER_ESC] WITH PASSWORD = N'$PASS_ESC', CHECK_POLICY = OFF, CHECK_EXPIRATION = OFF;
ELSE
    ALTER LOGIN [$USER_ESC] WITH PASSWORD = N'$PASS_ESC', CHECK_POLICY = OFF, CHECK_EXPIRATION = OFF;
ALTER LOGIN [$USER_ESC] ENABLE;
ALTER LOGIN [$USER_ESC] WITH DEFAULT_DATABASE = [$DB_NAME];
"

echo "==> Asignando permisos sobre [$DB_NAME]..."
"$SQLCMD" -S "$DB_HOST" -U sa -P "$MSSQL_SA_PASSWORD" -C -b -d "$DB_NAME" -Q "
IF USER_ID(N'$USER_ESC') IS NULL
    CREATE USER [$USER_ESC] FOR LOGIN [$USER_ESC];
ELSE
    ALTER USER [$USER_ESC] WITH LOGIN = [$USER_ESC];
"

# Los roles se asignan en un lote separado para garantizar que el usuario ya exista.
"$SQLCMD" -S "$DB_HOST" -U sa -P "$MSSQL_SA_PASSWORD" -C -b -d "$DB_NAME" -Q "
IF NOT EXISTS (
    SELECT 1
    FROM sys.database_role_members AS drm
    INNER JOIN sys.database_principals AS r ON r.principal_id = drm.role_principal_id
    INNER JOIN sys.database_principals AS m ON m.principal_id = drm.member_principal_id
    WHERE r.name = 'db_datareader' AND m.name = N'$USER_ESC'
)
    ALTER ROLE db_datareader ADD MEMBER [$USER_ESC];

IF NOT EXISTS (
    SELECT 1
    FROM sys.database_role_members AS drm
    INNER JOIN sys.database_principals AS r ON r.principal_id = drm.role_principal_id
    INNER JOIN sys.database_principals AS m ON m.principal_id = drm.member_principal_id
    WHERE r.name = 'db_datawriter' AND m.name = N'$USER_ESC'
)
    ALTER ROLE db_datawriter ADD MEMBER [$USER_ESC];
"

echo "==> Base de datos inicializada correctamente."
