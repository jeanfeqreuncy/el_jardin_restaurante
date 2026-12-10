# 04 · Despliegue y operación

## 1. Requisitos previos

| Recurso | Mínimo |
|---|---|
| CPU / RAM | 2 vCPU / 4 GB (SQL Server consume ~2 GB) |
| Disco | 5 GB libres |
| Software | Docker Engine 24+, Docker Compose v2, Git, curl |
| Red | Puerto 8080 (web) y 1433 (BD, opcional) |

## 2. Preparación de dependencias

```bash
git clone https://github.com/jeanfeqreuncy/el_jardin_restaurante.git
cd el_jardin_restaurante
cp .env.example .env
```

Editar `.env`:

```dotenv
APP_ENV=production
APP_VERSION=1.0.0
DB_PASS="<clave-fuerte-de-la-app>"
MSSQL_SA_PASSWORD="<clave-fuerte-de-sa>"
APP_PORT=8080
```

> Las claves deben cumplir la política de SQL Server: mayúscula, minúscula, número y símbolo, mínimo 8 caracteres.

## 3. Despliegue inicial

```bash
docker compose up -d --build
```

Secuencia automática:

1. `db` inicia SQL Server 2022 y su healthcheck espera a que acepte conexiones.
2. `db-init` ejecuta `database.sql` (base, tablas, índices) y crea el login `eljardin_app` con los permisos `db_datareader` y `db_datawriter`.
3. `web` se construye con PHP 8.3, Apache y los drivers `sqlsrv`/`pdo_sqlsrv`, y arranca en el puerto 8080.

## 4. Verificación post-despliegue

```bash
docker compose ps
bash scripts/verify-deploy.sh http://localhost:8080
```

Resultado esperado:

```
[OK]   /            -> 200
[OK]   /carta.php   -> 200
...
[OK] health.php reporta base_datos ok
RESULTADO: despliegue operativo.
```

Verificación manual:

| Comprobación | Comando | Esperado |
|---|---|---|
| Estado de contenedores | `docker compose ps` | `db` healthy, `web` up, `db-init` exited (0) |
| Estado de la app | `curl -s localhost:8080/health.php` | `"base_datos": "ok"` |
| Login administrativo | abrir `/login.php` | formulario visible |
| Reserva de prueba | abrir `/reservas.php` | código de reserva generado |
| Logs sin errores | `docker compose logs --tail=50 web` | sin `Fatal error` |

## 5. Despliegue incremental de nuevas versiones

```bash
git pull origin main
git checkout v1.1.0            # opcional: versión etiquetada
docker compose build web
docker compose up -d --no-deps web
bash scripts/verify-deploy.sh
```

`--no-deps` evita recrear la base de datos en despliegues de solo aplicación.

## 6. Supervisión y disponibilidad

| Indicador | Fuente | Umbral |
|---|---|---|
| Disponibilidad del sitio | `health.php` HTTP 200 | ≥ 99 % |
| Estado de la base | `health.php` → `base_datos` | `ok` |
| Reinicios inesperados | `docker compose ps` | 0 |
| Uso de disco del volumen | `docker system df` | < 80 % |
| Errores en logs | `docker compose logs web` | sin `Fatal error` |

Healthchecks configurados:

- `db`: `sqlcmd -Q "SELECT 1"` cada 10 s.
- `web`: `GET /health.php` cada 15 s.

Programar una comprobación externa (cron, Uptime Kuma o GitHub Actions programado) apuntando a `/health.php`.

## 7. Control de versiones desplegadas

```bash
git tag -a v1.0.0 -m "Entrega final - El Jardin"
git push origin v1.0.0

docker image inspect el-jardin/web:1.0.0 --format '{{.Id}}'
```

Convención: `vMAJOR.MINOR.PATCH`. La versión visible en `health.php` proviene de `APP_VERSION`.

## 8. Rollback

```bash
# Volver a la versión anterior del código
git checkout v0.9.0

# Reconstruir solo la aplicación
docker compose build web
docker compose up -d --no-deps web
bash scripts/verify-deploy.sh
```

Si el problema está en la base de datos:

```bash
docker compose stop web
docker run --rm -v el-jardin_mssql-data:/data -v "$PWD/backups:/backup" alpine \
  tar czf /backup/mssql-$(date +%F).tgz -C /data .
docker compose up -d
```

## 9. Respaldo y restauración

Respaldo del volumen:

```bash
docker run --rm -v el-jardin_mssql-data:/data -v "$PWD/backups:/backup" alpine \
  tar czf /backup/mssql-$(date +%F).tgz -C /data .
```

Restauración:

```bash
docker compose down
docker run --rm -v el-jardin_mssql-data:/data -v "$PWD/backups:/backup" alpine \
  sh -c "rm -rf /data/* && tar xzf /backup/mssql-FECHA.tgz -C /data"
docker compose up -d
```

## 10. Apagado ordenado

```bash
docker compose down          # conserva el volumen de datos
docker compose down -v       # elimina también la base de datos (solo pruebas)
```
