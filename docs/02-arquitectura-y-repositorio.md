# 02 · Arquitectura y control de versiones

## 1. Vista de arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                        Navegador                            │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP :8080
┌───────────────────────────▼─────────────────────────────────┐
│ Contenedor web: php:8.3-apache                              │
│  ├── Sitio público (index, carta, experiencias, reservas…)  │
│  ├── Panel administrativo (login, admin, logout)            │
│  ├── config/env.php        → carga de variables             │
│  ├── config/database.php   → PDO_SQLSRV                     │
│  ├── config/auth.php       → sesión y CSRF                  │
│  └── health.php            → estado del servicio            │
└───────────────────────────┬─────────────────────────────────┘
                            │ TDS 1433
┌───────────────────────────▼─────────────────────────────────┐
│ Contenedor db: mcr.microsoft.com/mssql/server:2022-latest   │
│  └── el_jardin_restaurante                                  │
│       ├── dbo.usuarios                                      │
│       ├── dbo.reservas                                      │
│       └── dbo.mensajes                                      │
└─────────────────────────────────────────────────────────────┘
        ▲
        │ db-init (una ejecución): database.sql + login de app
```

## 2. Componentes

| Componente | Responsabilidad | Archivos |
|---|---|---|
| Presentación | Vistas y estilos | `index.php`, `carta.php`, `experiencias.php`, `includes/`, `assets/` |
| Reservas | Alta y validación de reservas + correo | `reservas.php` |
| Contacto | Registro de mensajes | `contacto.php` |
| Administración | Autenticación y gestión | `login.php`, `admin.php`, `logout.php` |
| Configuración | Entorno, BD, correo, sesión | `config/` |
| Observabilidad | Estado de app y BD | `health.php` |
| Operación | Contenedores e inicialización | `Dockerfile`, `docker-compose.yml`, `docker/` |
| Calidad | Pipeline y verificaciones | `.github/workflows/ci.yml`, `scripts/` |

## 3. Modelo de datos

| Tabla | Campos principales | Restricciones |
|---|---|---|
| `usuarios` | `id`, `usuario`, `nombre`, `password_hash`, `activo` | `usuario` único; hash con `password_hash()` |
| `reservas` | `codigo`, `nombre`, `correo`, `fecha`, `hora`, `personas`, `estado` | `codigo` único; `estado` en (Pendiente, Confirmada, Cancelada); personas 1–20 |
| `mensajes` | `nombre`, `correo`, `mensaje`, `estado` | `estado` en (Nuevo, Leido) |

Índices: `IX_reservas_fecha_hora`, `IX_reservas_estado`, `IX_mensajes_estado`.

## 4. Organización del repositorio

```
.
├── .github/workflows/ci.yml
├── config/            # env, database, mail, auth
├── docker/            # db-init.sh, db-healthcheck.sh
├── docs/              # documentación 01–06
├── includes/          # header.php, footer.php
├── assets/            # css, js, i18n
├── scripts/           # verify-deploy.sh, check-secrets.sh
├── health.php
├── database.sql
├── crear_usuario_sqlserver.sql
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

Convenciones:

- Un archivo = una responsabilidad clara.
- Nombres en `snake_case` para archivos, `camelCase` para funciones JS.
- CSS con metodología BEM (`bloque__elemento--modificador`).

## 5. Ramas y flujo de trabajo

```
main        ●───────────────●──────────────●  (tags: v1.0.0)
             \             /              /
develop       ●───●───●───●───●───●──────●
                   \     /     \   /
feature/docker      ●───●       ●─●
feature/ci                        (feature/ci)
```

| Rama | Origen | Destino | Uso |
|---|---|---|---|
| `main` | — | — | Código estable y entregable |
| `develop` | `main` | `main` | Integración continua de features |
| `feature/<tema>` | `develop` | `develop` | Trabajo aislado por funcionalidad |
| `hotfix/<tema>` | `main` | `main` + `develop` | Corrección urgente |

Reglas:

1. No se hace commit directo a `main`.
2. Cada `feature/*` se integra mediante **Pull Request** con al menos una revisión.
3. El PR solo se fusiona con el pipeline en verde.
4. Se usa `--no-ff` para conservar la evidencia de la rama en el historial.

## 6. Convención de commits

```
<tipo>(<alcance>): <descripción en imperativo>

feat(reservas): agregar validación de hora mínima
fix(contacto): corregir escape de mensajes largos
docs(readme): documentar verificación post-despliegue
ci: cachear capas de Docker
build(docker): instalar msodbcsql18
```

Tipos permitidos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `build`, `ci`, `chore`.

## 7. Revisión de cambios (Pull Request)

Checklist del revisor:

- [ ] El cambio corresponde al issue o tarea.
- [ ] No incluye `.env` ni credenciales.
- [ ] Pasa los tres jobs del pipeline.
- [ ] La documentación se actualizó si cambió el comportamiento.
- [ ] Se probó el flujo afectado (reserva, login, admin).
