# 05 · Manual de incidencias

Guía rápida para diagnosticar y resolver los problemas más frecuentes del puesto de trabajo digital.

## Diagnóstico inicial

```bash
docker compose ps                  # ¿están los tres contenedores?
docker compose logs --tail=100     # errores recientes
curl -s http://localhost:8080/health.php
```

Interpretación de `health.php`:

| Respuesta | Significado |
|---|---|
| `200` + `"base_datos": "ok"` | Todo operativo |
| `503` + `"base_datos": "error"` | La app responde, pero no conecta a SQL Server |
| Sin respuesta | El contenedor `web` no está en ejecución |

---

## INC-01 · `web` no inicia o reinicia en bucle

**Síntomas:** `docker compose ps` muestra `Restarting`; el puerto 8080 no responde.

**Diagnóstico:**

```bash
docker compose logs --tail=100 web
docker compose config
```

**Causas y solución:**

| Causa | Solución |
|---|---|
| Puerto 8080 ocupado | Cambiar `APP_PORT=8081` en `.env` y `docker compose up -d` |
| Error de sintaxis en un `.php` | `docker compose exec web php -l archivo.php` y corregir |
| Imagen no construida | `docker compose build --no-cache web` |
| Falta `.env` | `cp .env.example .env` |

---

## INC-02 · `db` no llega a `healthy`

**Síntomas:** `db` permanece en `starting`; `db-init` no se ejecuta.

**Diagnóstico:**

```bash
docker compose logs db
docker stats --no-stream
```

**Causas y solución:**

| Causa | Solución |
|---|---|
| Menos de 2 GB de RAM asignados a Docker | Aumentar memoria en Docker Desktop → Settings → Resources |
| `MSSQL_SA_PASSWORD` débil | Usar mayúscula, minúscula, número y símbolo (mín. 8) |
| Volumen corrupto | `docker compose down -v` (solo en pruebas) y volver a levantar |
| `ACCEPT_EULA` ausente | Verificar `ACCEPT_EULA=Y` en `.env` |

---

## INC-03 · `db-init` termina con error

**Síntomas:** `db-init` en estado `exited (1)`; `web` no arranca.

**Diagnóstico:**

```bash
docker compose logs db-init
```

**Causas y solución:**

| Mensaje | Causa | Solución |
|---|---|---|
| `sqlcmd no encontrado` | Imagen de SQL Server sin herramientas | Actualizar a `2022-latest` |
| `Login failed for user 'sa'` | `MSSQL_SA_PASSWORD` distinta a la del volumen existente | Usar la clave original o recrear el volumen |
| `DB_PASS no esta definido` | Falta la variable en `.env` | Completar `DB_PASS` |
| `Cannot open database` | `database.sql` falló antes | Revisar el error previo en el log |

Reintentar la inicialización sin recrear todo:

```bash
docker compose run --rm db-init
```

---

## INC-04 · `health.php` responde 503

**Síntomas:** la web carga, pero la base no conecta.

**Diagnóstico:**

```bash
docker compose exec web php -r "var_dump(in_array('sqlsrv', PDO::getAvailableDrivers()));"
docker compose exec web php -r "require 'config/database.php'; db(); echo 'conectado';"
docker compose logs web | grep -i "healthcheck\|SQLSTATE"
```

**Causas y solución:**

| Causa | Solución |
|---|---|
| `DB_PASS` distinta a la del login creado | Igualar `.env` con la clave usada por `db-init` y reiniciar `web` |
| Login sin permisos | `docker compose run --rm db-init` (reaplica permisos) |
| `DB_SERVER` incorrecto | En Compose debe ser `db` |
| `pdo_sqlsrv` no cargado | Reconstruir la imagen: `docker compose build --no-cache web` |

---

## INC-05 · Error `could not find driver` en XAMPP

**Síntomas:** en local (sin Docker) aparece `could not find driver`.

**Solución:**

1. Descargar los drivers de <https://learn.microsoft.com/sql/connect/php/download-drivers-php-sql-server> para la versión de PHP.
2. Copiar `php_pdo_sqlsrv_*.dll` y `php_sqlsrv_*.dll` a `C:\xampp\php\ext`.
3. Habilitar en `php.ini`:
   ```ini
   extension=php_pdo_sqlsrv_83_ts.dll
   extension=php_sqlsrv_83_ts.dll
   ```
4. Reiniciar Apache y comprobar con `php -m`.

---

## INC-06 · `Login failed for user 'eljardin_app'`

**Causas:**

- La clave de `.env` no coincide con la del login.
- El login fue creado con `CHECK_POLICY=ON` y la clave no cumple la política.
- El usuario existe en `master` pero no en la base.

**Solución:** volver a ejecutar la inicialización, que crea o actualiza el login y sus permisos:

```bash
docker compose run --rm db-init
docker compose restart web
```

En local con SSMS, ejecutar `crear_usuario_sqlserver.sql` con la clave definitiva.

---

## INC-07 · Las reservas no envían correo

**Síntomas:** la reserva se guarda, pero no llega el correo.

**Diagnóstico:** revisar `MAIL_*` en `.env` y los logs:

```bash
docker compose logs web | grep -i smtp
```

**Causas:** `MAIL_HOST` vacío, credenciales SMTP incorrectas, puerto bloqueado por el proveedor o TLS no soportado. Mientras no exista un SMTP real, el sistema guarda la reserva y no falla.

---

## INC-08 · El pipeline falla en GitHub Actions

1. Abrir la ejecución en **Actions**.
2. Identificar el job rojo (`validacion`, `imagen` o `despliegue`).
3. Leer el primer error del paso; los posteriores suelen ser consecuencia.
4. Reproducir localmente:

```bash
cp .env.example .env
bash scripts/check-secrets.sh
find . -name '*.php' -exec php -l {} \;
docker compose config --quiet
docker compose up -d --build
bash scripts/verify-deploy.sh
```

5. Corregir en una rama `fix/*`, subir y abrir Pull Request.

---

## INC-09 · Credencial expuesta

1. Rotar la clave en SQL Server (`ALTER LOGIN ... WITH PASSWORD`).
2. Actualizar `.env` y el gestor de secretos.
3. Verificar que `.env` no esté versionado: `git ls-files | findstr .env`.
4. Si estuvo en un commit, eliminarla del historial (`git filter-repo`) y avisar al equipo.
5. Registrar el incidente con fecha, causa y acción correctiva.

---

## Contacto y escalamiento

| Nivel | Responsable | Tiempo de respuesta |
|---|---|---|
| N1 | Equipo de desarrollo | 1 hora |
| N2 | Administrador de la base de datos | 4 horas |
| N3 | Proveedor de infraestructura | 24 horas |
