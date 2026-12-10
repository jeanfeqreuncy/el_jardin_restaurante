#!/usr/bin/env bash
# Healthcheck del contenedor SQL Server.
set -euo pipefail

for candidate in /opt/mssql-tools18/bin/sqlcmd /opt/mssql-tools/bin/sqlcmd; do
    if [ -x "$candidate" ]; then
        if "$candidate" -S 127.0.0.1 -U sa -P "$MSSQL_SA_PASSWORD" -C -b -Q "SELECT 1" >/dev/null 2>&1; then
            exit 0
        fi
    fi
done

exit 1
