# El JardÃ­n â€“ Restaurante

[![CI](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/workflows/ci.yml/badge.svg)](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/workflows/ci.yml)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)](docker-compose.yml)
[![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?logo=php&logoColor=white)](Dockerfile)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-2022-CC2927?logo=microsoftsqlserver&logoColor=white)](docker-compose.yml)

**Puesto de trabajo digital para un emprendimiento local de Cusco**

> **Estado del proyecto:** pipeline en verde ✅ · [última ejecución](https://github.com/jeanfeqreuncy/el_jardin_restaurante/actions/runs/48618784874) · [release v1.0.0](https://github.com/jeanfeqreuncy/el_jardin_restaurante/releases/tag/v1.0.0)

Sitio web pÃºblico, reservas en lÃ­nea, formulario de contacto y panel administrativo para el restaurante **El JardÃ­n**. Proyecto de la unidad didÃ¡ctica **Despliegue y OperaciÃ³n (DevOps)**: cÃ³digo versionado en GitHub, integraciÃ³n continua con GitHub Actions y despliegue reproducible con Docker.

---

## 1. Caso y propuesta de valor

**Contexto.** El JardÃ­n es un restaurante de cocina saludable ubicado en la Plaza de Armas de Cusco. Gestiona reservas por telÃ©fono y mensajes por redes sociales, sin un registro centralizado ni visibilidad de la ocupaciÃ³n.

**ProblemÃ¡tica.** PÃ©rdida de reservas, informaciÃ³n dispersa, atenciÃ³n manual fuera de horario y ausencia de un canal oficial de contacto.

**SoluciÃ³n.** Un puesto de trabajo digital que centraliza:

- Carta gastronÃ³mica y experiencias del restaurante (espaÃ±ol, inglÃ©s, portuguÃ©s y francÃ©s).
- Reservas en lÃ­nea con cÃ³digo de confirmaciÃ³n y correo al cliente.
- Formulario de contacto con bandeja de mensajes.
- Panel administrativo protegido con sesiÃ³n, CSRF y contraseÃ±as con `password_hash`.
- VerificaciÃ³n de estado del servicio (`health.php`) para operaciÃ³n y monitoreo.

MÃ¡s detalle en [`docs/01-propuesta-y-entornos.md`](docs/01-propuesta-y-entornos.md).

---

## 2. Arquitectura

```
Navegador
    â”‚  HTTP :8080
    â–¼
â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”        â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
â”‚  web (PHP 8.3 + Apache)  â”‚  TDS   â”‚  db (SQL Server 2022)      â”‚
â”‚  PDO_SQLSRV + sitio      â”‚â”€â”€â”€â”€â”€â”€â”€â–¶â”‚  el_jardin_restaurante     â”‚
â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜        â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
    â–²                                        â–²
    â”‚ build                                  â”‚ database.sql + db-init.sh
    â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Docker Compose â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
```

| Componente | TecnologÃ­a |
|---|---|
| AplicaciÃ³n | PHP 8.3, Apache `mod_rewrite` |
| Base de datos | Microsoft SQL Server 2022 (driver `pdo_sqlsrv`) |
| Contenedores | Dockerfile + Docker Compose |
| CI/CD | GitHub Actions (validaciÃ³n, build, despliegue y verificaciÃ³n) |
| ConfiguraciÃ³n | Variables de entorno (`.env`, nunca versionado) |

Detalle completo en [`docs/02-arquitectura-y-repositorio.md`](docs/02-arquitectura-y-repositorio.md).

---

## 3. Estructura del repositorio

```
el_jardin_restaurante/
â”œâ”€â”€ .github/workflows/ci.yml     # Pipeline de integraciÃ³n continua
â”œâ”€â”€ config/                      # ConexiÃ³n BD, correo, sesiÃ³n y CSRF
â”œâ”€â”€ docker/                      # Scripts de inicializaciÃ³n y healthcheck
â”œâ”€â”€ docs/                        # DocumentaciÃ³n tÃ©cnica y de operaciÃ³n
â”œâ”€â”€ includes/                    # Header y footer compartidos
â”œâ”€â”€ scripts/                     # VerificaciÃ³n post-despliegue y secretos
â”œâ”€â”€ assets/                      # CSS, JS e i18n del chatbot
â”œâ”€â”€ admin.php                    # Panel administrativo
â”œâ”€â”€ carta.php Â· experiencias.php
â”œâ”€â”€ contacto.php Â· reservas.php
â”œâ”€â”€ index.php Â· login.php Â· logout.php
â”œâ”€â”€ health.php                   # Estado del servicio (JSON)
â”œâ”€â”€ database.sql                 # Base de datos, tablas e Ã­ndices
â”œâ”€â”€ crear_usuario_sqlserver.sql  # Login de aplicaciÃ³n (plantilla)
â”œâ”€â”€ Dockerfile
â”œâ”€â”€ docker-compose.yml
â”œâ”€â”€ .env.example                 # Plantilla de variables (sin secretos)
â””â”€â”€ README.md
```

---

## 4. Inicio rÃ¡pido con Docker

### Requisitos

- Docker Engine 24+ y Docker Compose v2 (`docker compose version`)
- Git
- Puerto `8080` libre (o cambia `APP_PORT` en `.env`)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/jeanfeqreuncy/el_jardin_restaurante.git
cd el_jardin_restaurante

# 2. Crear la configuraciÃ³n local a partir de la plantilla
cp .env.example .env
#    Edita .env y define DB_PASS y MSSQL_SA_PASSWORD con claves propias.

# 3. Construir y levantar los servicios
docker compose up -d --build

# 4. Verificar el despliegue
bash scripts/verify-deploy.sh http://localhost:8080
```

Servicios resultantes:

| Servicio | URL / puerto | DescripciÃ³n |
|---|---|---|
| `web` | http://localhost:8080 | Sitio y panel administrativo |
| `db` | localhost:1433 | SQL Server 2022 |
| `db-init` | â€” | Crea la base, tablas y el login de la app (idempotente) |

Comandos de operaciÃ³n habituales:

```bash
docker compose ps                  # Estado de los contenedores
docker compose logs -f web         # Logs de la aplicaciÃ³n
docker compose logs -f db          # Logs de SQL Server
docker compose exec web php -m     # Verificar extensiones cargadas
docker compose down                # Detener (conserva datos)
docker compose down -v             # Detener y borrar el volumen de datos
```

### VerificaciÃ³n post-despliegue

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

Si `base_datos` no es `ok`, revisa la secciÃ³n de incidencias en [`docs/05-manual-incidencias.md`](docs/05-manual-incidencias.md).

---

## 5. Variables de entorno

Todas las credenciales se leen de variables de entorno. El archivo `.env` **no se versiona**; `.env.example` documenta las claves necesarias.

| Variable | Ejemplo | DescripciÃ³n |
|---|---|---|
| `APP_ENV` | `production` | Entorno: `development`, `testing`, `production` |
| `APP_VERSION` | `1.0.0` | VersiÃ³n desplegada (se muestra en `health.php`) |
| `DB_SERVER` | `db` | Host de SQL Server (`db` en Docker) |
| `DB_NAME` | `el_jardin_restaurante` | Nombre de la base |
| `DB_USER` / `DB_PASS` | `eljardin_app` / `********` | Login de la aplicaciÃ³n |
| `DB_ENCRYPT` | `true` | Cifrado de la conexiÃ³n |
| `DB_TRUST_SERVER_CERTIFICATE` | `true` | Solo desarrollo (certificado autofirmado) |
| `MSSQL_SA_PASSWORD` | `********` | Clave del usuario `sa` del contenedor |
| `APP_PORT` | `8080` | Puerto pÃºblico del servicio web |
| `MAIL_*` | â€” | ParÃ¡metros SMTP del correo de reservas |

> **Seguridad:** si una credencial llegÃ³ a un commit o a una captura, considÃ©rala comprometida y cÃ¡mbiala.

---

## 6. EjecuciÃ³n local con XAMPP (alternativa)

1. Copia el proyecto en `C:\xampp\htdocs\el_jardin_restaurante`.
2. Habilita `pdo_sqlsrv` y `sqlsrv` en `C:\xampp\php\php.ini`.
3. Copia `.env.example` como `.env` y ajusta `DB_SERVER` a tu instancia (por ejemplo `localhost\SQLEXPRESS`).
4. Ejecuta `database.sql` y `crear_usuario_sqlserver.sql` desde SSMS con una cuenta administradora.
5. Abre <http://localhost/el_jardin_restaurante/index.php>.

---

## 7. Flujo de trabajo con Git

| Rama | PropÃ³sito | ProtecciÃ³n |
|---|---|---|
| `main` | VersiÃ³n estable / entregable | Solo merges desde `develop` |
| `develop` | IntegraciÃ³n de funcionalidades | Requiere CI en verde |
| `feature/*` | Trabajo por funcionalidad | Se integra con Pull Request |
| `hotfix/*` | Correcciones urgentes | Se integra a `main` y `develop` |

ConvenciÃ³n de commits (**Conventional Commits**):

```
feat:     nueva funcionalidad
fix:      correcciÃ³n de error
docs:     documentaciÃ³n
ci:       cambios en el pipeline
build:    Docker / dependencias
refactor: reorganizaciÃ³n sin cambio funcional
test:     pruebas
chore:    tareas menores
```

Ejemplo: `feat(reservas): validar disponibilidad por franja horaria`

GuÃ­a completa en [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## 8. IntegraciÃ³n continua y despliegue

El pipeline [`.github/workflows/ci.yml`](.github/workflows/ci.yml) se ejecuta en cada `push` a `main`/`develop`, en Pull Requests y de forma manual.

| Etapa | QuÃ© valida |
|---|---|
| **ValidaciÃ³n** | Sintaxis de todos los `.php`, `.env` no versionado, ausencia de credenciales, `docker compose config` y scripts de shell |
| **Build** | ConstrucciÃ³n de la imagen y presencia de `sqlsrv`/`pdo_sqlsrv` |
| **Despliegue** | `docker compose up`, espera de disponibilidad, `health.php` y pÃ¡ginas pÃºblicas en HTTP 200 |

Los reportes quedan en la pestaÃ±a **Actions** de GitHub. Un Pull Request no debe integrarse con el pipeline en rojo.

Detalle en [`docs/03-integracion-continua.md`](docs/03-integracion-continua.md).

### Versionado y rollback

```bash
git tag -a v1.0.0 -m "Entrega final"
git push origin v1.0.0
```

Para volver a una versiÃ³n anterior:

```bash
git checkout v0.9.0
docker compose up -d --build
```

---

## 9. DocumentaciÃ³n

| Documento | Contenido |
|---|---|
| [`docs/01-propuesta-y-entornos.md`](docs/01-propuesta-y-entornos.md) | DiagnÃ³stico, propuesta, requisitos y entornos |
| [`docs/02-arquitectura-y-repositorio.md`](docs/02-arquitectura-y-repositorio.md) | Arquitectura, modelo de datos y ramas |
| [`docs/03-integracion-continua.md`](docs/03-integracion-continua.md) | Pipeline, reportes y errores frecuentes |
| [`docs/04-despliegue-y-operacion.md`](docs/04-despliegue-y-operacion.md) | Manual de despliegue, monitoreo y rollback |
| [`docs/05-manual-incidencias.md`](docs/05-manual-incidencias.md) | GuÃ­a de resoluciÃ³n de incidencias |
| [`docs/06-entrega-y-checklist.md`](docs/06-entrega-y-checklist.md) | Checklist de entrega y guion de demostraciÃ³n |

---

## 10. Integrantes

| Integrante | Correo |
|---|---|
| _(completar)_ | 20242D023@khipu.edu.pe |
| _(completar)_ | 20242D062@khipu.edu.pe |

**Unidad didÃ¡ctica:** Despliegue y OperaciÃ³n (DevOps) Â· **Entrega final:** 18/12/2026

---

## 11. Licencia

Proyecto acadÃ©mico desarrollado para el Instituto Khipu. Uso educativo.
