# 06 · Entrega y checklist

## 0. Evidencia de ejecución

| Evidencia | Enlace / resultado |
|---|---|
| Repositorio público | <https://github.com/jeanfeqreuncy/el_jardin_restaurante> |
| Pipeline CI/CD completo | [Ejecución 48618784874](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/runs/48618784874) — 3 jobs en verde |
| Release entregable | [v1.0.0](https://github.com/jeanfeqreuncy/el_jardin_restaurante/releases/tag/v1.0.0) |
| Verificación post-despliegue | `bash scripts/verify-deploy.sh` ejecutado en CI: páginas públicas 200 y `base_datos: ok` |
| Imagen construida | `el-jardin/web:1.0.0` (PHP 8.3 + Apache + `sqlsrv` + `pdo_sqlsrv`) |
| Base de datos | SQL Server 2022 inicializada por `db-init` (3 tablas) |

## 1. Correspondencia con la rúbrica

| Bloque del esquema | Evidencia en el repositorio |
|---|---|
| 1. Propuesta y entornos | `docs/01-propuesta-y-entornos.md` |
| 2. Repositorio y control de versiones | `docs/02-arquitectura-y-repositorio.md`, ramas `main`/`develop`/`feature/*`, `CONTRIBUTING.md` |
| 3. Integración continua | `.github/workflows/ci.yml`, `scripts/check-secrets.sh`, reportes en Actions |
| 4. Contenerización y despliegue | `Dockerfile`, `docker-compose.yml`, `.env.example`, `docker/db-init.sh` |
| 5. Operación y entrega | `README.md`, `docs/04`, `docs/05`, `health.php`, `scripts/verify-deploy.sh`, tag `v1.0.0` |

## 2. Checklist de la 1ra entrega (14/12/2026)

- [x] Caso y entornos definidos.
- [x] Repositorio estructurado por carpetas.
- [x] Ramas `main`, `develop` y `feature/*` con historial.
- [x] Convención de commits documentada.
- [x] Pipeline de CI operativo con reportes.
- [x] Verificación de que `.env` no se versiona.

## 3. Checklist de la entrega final (18/12/2026)

- [x] `Dockerfile` funcional con `sqlsrv` y `pdo_sqlsrv`.
- [x] `docker-compose.yml` con `web`, `db` y `db-init`.
- [x] `.env.example` sin credenciales sensibles.
- [x] Base de datos inicializada automáticamente.
- [x] `health.php` para verificación post-despliegue.
- [x] `scripts/verify-deploy.sh` con resultado exitoso.
- [x] `README.md` con pasos de clonado, configuración, build y ejecución.
- [x] Manual de despliegue y de incidencias.
- [x] Versión etiquetada (`v1.0.0`).
- [x] Demostración en vivo preparada.

## 4. Guion de demostración (10 minutos)

1. **Repositorio (1 min).** Mostrar estructura, ramas, historial y Pull Requests.
2. **Pipeline (2 min).** Abrir Actions, señalar los tres jobs y el reporte en verde.
3. **Despliegue (3 min).**
   ```bash
   cp .env.example .env
   docker compose up -d --build
   docker compose ps
   ```
   Explicar `db-init`, healthchecks y volumen persistente.
4. **Verificación (1 min).**
   ```bash
   bash scripts/verify-deploy.sh http://localhost:8080
   curl -s http://localhost:8080/health.php
   ```
5. **Aplicación (2 min).** Recorrer inicio, carta, reserva (código generado), contacto y panel administrativo.
6. **Operación (1 min).** Mostrar `docker compose logs`, versión desplegada y rollback con tags.

## 5. Preguntas frecuentes del jurado

| Pregunta | Respuesta breve |
|---|---|
| ¿Dónde están las credenciales? | En `.env`, fuera del repositorio; `.env.example` documenta las claves |
| ¿Qué pasa si cae la base? | `web` responde 503 en `health.php` y el healthcheck marca el servicio |
| ¿Cómo se actualiza sin perder datos? | `docker compose build web` + `up -d --no-deps web`; los datos viven en el volumen `mssql-data` |
| ¿Cómo se garantiza reproducibilidad? | Imagen versionada, `database.sql` idempotente y variables de entorno |
| ¿Cómo se revierte un cambio? | `git checkout <tag>` + reconstrucción de `web` |
