# 03 · Integración continua (CI)

## 1. Objetivo

Detectar errores antes de integrar cambios: sintaxis PHP inválida, credenciales expuestas, configuración Docker incorrecta, imagen que no compila o aplicación que no responde tras el despliegue.

## 2. Disparadores

| Evento | Ramas |
|---|---|
| `push` | `main`, `develop`, tags `v*` |
| `pull_request` | `main`, `develop` |
| `workflow_dispatch` | Manual desde la pestaña Actions |

## 3. Etapas del pipeline

Archivo: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)

```
validacion ──▶ imagen ──▶ despliegue
```

### Job 1 · `validacion` (≈ 1 min)

| Paso | Herramienta | Qué detecta |
|---|---|---|
| Control de credenciales | `scripts/check-secrets.sh` | `.env` versionado o claves reales en el código |
| Sintaxis PHP | `php -l` sobre todos los `*.php` | Errores de parseo |
| Configuración Compose | `docker compose config` | YAML inválido o variables faltantes |
| Scripts de shell | `shellcheck -S error` | Errores en `docker/*.sh` y `scripts/*.sh` |

### Job 2 · `imagen` (≈ 4–6 min)

- Construye la imagen con Buildx y caché de GitHub Actions.
- Verifica que `sqlsrv` y `pdo_sqlsrv` estén cargados dentro de la imagen.

### Job 3 · `despliegue` (≈ 3–5 min)

1. Copia `.env.example` a `.env` (sin secretos reales).
2. Ejecuta `docker compose up -d --build`.
3. Espera hasta 5 minutos a que `http://localhost:8080/` responda `200`.
4. Ejecuta `scripts/verify-deploy.sh`:
   - páginas públicas y login en `200`;
   - `health.php` con `"base_datos": "ok"`.
5. Publica los logs de los contenedores (siempre, incluso si falla).
6. Apaga el entorno con `docker compose down -v`.

## 4. Cómo leer un reporte

1. Repositorio → pestaña **Actions** → seleccionar la ejecución.
2. Cada job muestra sus pasos; el paso en rojo contiene el error.
3. Si falla `despliegue`, revisar el paso **Mostrar logs de los contenedores**.
4. Descargar los logs desde el ícono de opciones de la ejecución para adjuntarlos al issue.

## 5. Errores frecuentes y solución

| Síntoma en el reporte | Causa probable | Solución |
|---|---|---|
| `PHP Parse error` | Error de sintaxis en un `.php` | Corregir y volver a subir |
| `Se encontraron credenciales reales` | `.env` o clave dentro del código | Mover el valor a `.env` y rotar la clave |
| `docker compose config` falla | Variable sin valor / indentación YAML | Revisar `.env.example` y `docker-compose.yml` |
| `failed to solve: process ... msodbcsql18` | Repositorio de Microsoft no disponible | Reintentar la ejecución |
| `no such service: db` | Nombre de servicio cambiado | Sincronizar `DB_SERVER` con el nombre del servicio |
| `health.php` responde `503` | Login de aplicación mal creado o `DB_PASS` distinto | Revisar `db-init` y `.env` |
| `SQL Server no respondió a tiempo` | Contenedor `db` sin memoria suficiente | Aumentar recursos de Docker o revisar `docker compose logs db` |
| Timeout esperando la aplicación | `db-init` falló y `web` no arrancó | Revisar logs de `db-init` |

## 6. Evidencia de funcionamiento

- Historial de ejecuciones en **Actions** con checks verdes en `main`.
- Artefacto de imagen `el-jardin/web:1.0.0` construido en cada ejecución.
- `health.php` devuelve `base_datos: ok` tras el despliegue.
- Logs de los tres contenedores disponibles en la ejecución.

## 7. Mejoras previstas

- Análisis estático con PHPStan.
- Pruebas funcionales con Playwright sobre reservas y login.
- Publicación de la imagen en GitHub Container Registry.
- Escaneo de vulnerabilidades con Trivy.
