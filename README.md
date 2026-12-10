# El Jardín – Restaurante

[![CI](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/workflows/ci.yml/badge.svg)](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/workflows/ci.yml)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](docker-compose.yml)
[![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?logo=php&logoColor=white)](Dockerfile)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-2022-CC2927?logo=microsoftsqlserver&logoColor=white)](docker-compose.yml)

**Puesto de trabajo digital para un emprendimiento local de Cusco**

> **Estado del proyecto:** pipeline en verde ✅ – [–ltima ejecuci–n](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/runs/48618784874) – [release v1.0.0](https://github.com/jeanfeqreuncy/el_jardin_restaurante/releases/tag/v1.0.0)

Sitio web público, reservas en línea, formulario de contacto y panel administrativo para el restaurante **El Jardín**. Proyecto de la unidad didáctica **Despliegue y Operación (DevOps)**: código versionado en GitHub, integración continua con GitHub Actions y despliegue reproducible con Docker.

---

## 1. Caso y propuesta de valor

**Contexto.** El Jardín es un restaurante de cocina saludable ubicado en la Plaza de Armas de Cusco. Gestiona reservas por teléfono y mensajes por redes sociales, sin un registro centralizado ni visibilidad de la ocupación.

**Problemática.** Pérdida de reservas, información dispersa, atención manual fuera de horario y ausencia de un canal oficial de contacto.

**Solución.** Un puesto de trabajo digital que centraliza:

- Carta gastronómica y experiencias del restaurante (español, inglés, portugués y francés).
- Reservas en línea con código de confirmación y correo al cliente.
- Formulario de contacto con bandeja de mensajes.
- Panel administrativo protegido con sesión, CSRF y contraseñas con `password_hash`.
- Verificación de estado del servicio (`health.php`) para operación y monitoreo.

Más detalle en [`docs/01-propuesta-y-entornos.md`](docs/01-propuesta-y-entornos.md).

---

## 2. Arquitectura

```
Navegador
    │  HTTP :8080
    ▼
┌──────────────────────────┐        ┌────────────────────────────┐
│  web (PHP 8.3 + Apache)  │  TDS   │  db (SQL Server 2022)      │
│  PDO_SQLSRV + sitio      │───────▶│  el_jardin_restaurante     │
└──────────────────────────┘        └────────────────────────────┘
    ▲                                        ▲
    │ build                                  │ database.sql + db-init.sh
    └──────────── Docker Compose ────────────┘
```

| Componente | Tecnología |
|---|---|
| Aplicación | PHP 8.3, Apache `mod_rewrite` |
| Base de datos | Microsoft SQL Server 2022 (driver `pdo_sqlsrv`) |
| Contenedores | Dockerfile + Docker Compose |
| CI/CD | GitHub Actions (validación, build, despliegue y verificación) |
| Configuración | Variables de entorno (`.env`, nunca versionado) |

Detalle completo en [`docs/02-arquitectura-y-repositorio.md`](docs/02-arquitectura-y-repositorio.md).

---

## 3. Estructura del repositorio

```
el_jardin_restaurante/
├── .github/workflows/ci.yml     # Pipeline de integración continua
├── config/                      # Conexión BD, correo, sesión y CSRF
├── docker/                      # Scripts de inicialización y healthcheck
├── docs/                        # Documentación técnica y de operación
├── includes/                    # Header y footer compartidos
├── scripts/                     # Verificación post-despliegue y secretos
├── assets/                      # CSS, JS e i18n del chatbot
├── admin.php                    # Panel administrativo
├── carta.php · experiencias.php
├── contacto.php · reservas.php
├── index.php · login.php · logout.php
├── health.php                   # Estado del servicio (JSON)
├── database.sql                 # Base de datos, tablas e índices
├── crear_usuario_sqlserver.sql  # Login de aplicación (plantilla)
├── Dockerfile
├── docker-compose.yml
├── .env.example                 # Plantilla de variables (sin secretos)
└── README.md
```

---

## 4. Inicio rápido con Docker

### Requisitos

- Docker Engine 24+ y Docker Compose v2 (`docker compose version`)
- Git
- Puerto `8080` libre (o cambia `APP_PORT` en `.env`)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/jeanfeqreuncy/el_jardin_restaurante.git
cd el_jardin_restaurante

# 2. Crear la configuración local a partir de la plantilla
cp .env.example .env
#    Edita .env y define DB_PASS y MSSQL_SA_PASSWORD con claves propias.

# 3. Construir y levantar los servicios
docker compose up -d --build

# 4. Verificar el despliegue
bash scripts/verify-deploy.sh http://localhost:8080
```

Servicios resultantes:

| Servicio | URL / puerto | Descripción |
|---|---|---|
| `web` | http://localhost:8080 | Sitio y panel administrativo |
| `db` | localhost:1433 | SQL Server 2022 |
| `db-init` | — | Crea la base, tablas y el login de la app (idempotente) |

Comandos de operación habituales:

```bash
docker compose ps                  # Estado de los contenedores
docker compose logs -f web         # Logs de la aplicación
docker compose logs -f db          # Logs de SQL Server
docker compose exec web php -m     # Verificar extensiones cargadas
docker compose down                # Detener (conserva datos)
docker compose down -v             # Detener y borrar el volumen de datos
```

### Verificación post-despliegue

```bash
curl http://localhost:8080/health.php
```

```json
{
  "servicio": "el-jardin-restaurante",
  "entorno": "production",
  "version": "1.0.0",
  "base_datos": "ok",
  "base_datos_nombre": "el_jardin_restaurante",
  "tablas": 3
}
```

Si `base_datos` no es `ok`, revisa la sección de incidencias en [`docs/05-manual-incidencias.md`](docs/05-manual-incidencias.md).

---

## 5. Variables de entorno

Todas las credenciales se leen de variables de entorno. El archivo `.env` **no se versiona**; `.env.example` documenta las claves necesarias.

| Variable | Ejemplo | Descripción |
|---|---|---|
| `APP_ENV` | `production` | Entorno: `development`, `testing`, `production` |
| `APP_VERSION` | `1.0.0` | Versión desplegada (se muestra en `health.php`) |
| `DB_SERVER` | `db` | Host de SQL Server (`db` en Docker) |
| `DB_NAME` | `el_jardin_restaurante` | Nombre de la base |
| `DB_USER` / `DB_PASS` | `eljardin_app` / `********` | Login de la aplicación |
| `DB_ENCRYPT` | `true` | Cifrado de la conexión |
| `DB_TRUST_SERVER_CERTIFICATE` | `true` | Solo desarrollo (certificado autofirmado) |
| `MSSQL_SA_PASSWORD` | `********` | Clave del usuario `sa` del contenedor |
| `APP_PORT` | `8080` | Puerto público del servicio web |
| `MAIL_*` | — | Parámetros SMTP del correo de reservas |

> **Seguridad:** si una credencial llegó a un commit o a una captura, considérala comprometida y cámbiala.

---

## 6. Ejecución local con XAMPP (alternativa)

1. Copia el proyecto en `C:\xampp\htdocs\el_jardin_restaurante`.
2. Habilita `pdo_sqlsrv` y `sqlsrv` en `C:\xampp\php\php.ini`.
3. Copia `.env.example` como `.env` y ajusta `DB_SERVER` a tu instancia (por ejemplo `localhost\SQLEXPRESS`).
4. Ejecuta `database.sql` y `crear_usuario_sqlserver.sql` desde SSMS con una cuenta administradora.
5. Abre <http://localhost/el_jardin_restaurante/index.php>.

---

## 7. Flujo de trabajo con Git

| Rama | Propósito | Protección |
|---|---|---|
| `main` | Versión estable / entregable | Solo merges desde `develop` |
| `develop` | Integración de funcionalidades | Requiere CI en verde |
| `feature/*` | Trabajo por funcionalidad | Se integra con Pull Request |
| `hotfix/*` | Correcciones urgentes | Se integra a `main` y `develop` |

Convención de commits (**Conventional Commits**):

```
feat:     nueva funcionalidad
fix:      corrección de error
docs:     documentación
ci:       cambios en el pipeline
build:    Docker / dependencias
refactor: reorganización sin cambio funcional
test:     pruebas
chore:    tareas menores
```

Ejemplo: `feat(reservas): validar disponibilidad por franja horaria`

Guía completa en [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## 8. Integración continua y despliegue

El pipeline [`.github/workflows/ci.yml`](.github/workflows/ci.yml) se ejecuta en cada `push` a `main`/`develop`, en Pull Requests y de forma manual.

| Etapa | Qué valida |
|---|---|
| **Validación** | Sintaxis de todos los `.php`, `.env` no versionado, ausencia de credenciales, `docker compose config` y scripts de shell |
| **Build** | Construcción de la imagen y presencia de `sqlsrv`/`pdo_sqlsrv` |
| **Despliegue** | `docker compose up`, espera de disponibilidad, `health.php` y páginas públicas en HTTP 200 |

Los reportes quedan en la pestaña **Actions** de GitHub. Un Pull Request no debe integrarse con el pipeline en rojo.

Detalle en [`docs/03-integracion-continua.md`](docs/03-integracion-continua.md).

### Versionado y rollback

```bash
git tag -a v1.0.0 -m "Entrega final"
git push origin v1.0.0
```

Para volver a una versión anterior:

```bash
git checkout v0.9.0
docker compose up -d --build
```

---

## 9. Documentación

| Documento | Contenido |
|---|---|
| [`docs/01-propuesta-y-entornos.md`](docs/01-propuesta-y-entornos.md) | Diagnóstico, propuesta, requisitos y entornos |
| [`docs/02-arquitectura-y-repositorio.md`](docs/02-arquitectura-y-repositorio.md) | Arquitectura, modelo de datos y ramas |
| [`docs/03-integracion-continua.md`](docs/03-integracion-continua.md) | Pipeline, reportes y errores frecuentes |
| [`docs/04-despliegue-y-operacion.md`](docs/04-despliegue-y-operacion.md) | Manual de despliegue, monitoreo y rollback |
| [`docs/05-manual-incidencias.md`](docs/05-manual-incidencias.md) | Guía de resolución de incidencias |
| [`docs/06-entrega-y-checklist.md`](docs/06-entrega-y-checklist.md) | Checklist de entrega y guion de demostración |

---

## 10. Integrantes

| Integrante | Correo |
|---|---|
| Jean | 20242D023@khipu.edu.pe |
| América | 20242D062@khipu.edu.pe |

**Unidad didáctica:** Despliegue y Operación (DevOps) · **Entrega final:** 18/12/2026

---

## 11. Licencia

Proyecto académico desarrollado para el Instituto Khipu. Uso educativo.
