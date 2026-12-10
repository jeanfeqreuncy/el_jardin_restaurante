# Guía de contribución

## Ramas

| Rama | Uso |
|---|---|
| `main` | Versión estable y entregable. Solo recibe merges desde `develop`. |
| `develop` | Integración de funcionalidades. |
| `feature/<tema>` | Nueva funcionalidad (ej. `feature/docker-despliegue`). |
| `fix/<tema>` | Corrección de errores. |
| `hotfix/<tema>` | Corrección urgente desde `main`. |

Crear una rama:

```bash
git checkout develop
git pull origin develop
git checkout -b feature/mi-funcionalidad
```

## Commits

Formato **Conventional Commits**:

```
<tipo>(<alcance opcional>): <descripción en imperativo>
```

| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de error |
| `docs` | Documentación |
| `style` | Formato sin cambio de lógica |
| `refactor` | Reorganización sin cambio funcional |
| `test` | Pruebas |
| `build` | Docker o dependencias |
| `ci` | Pipeline |
| `chore` | Tareas menores |

Ejemplos:

```
feat(reservas): validar disponibilidad por franja horaria
fix(admin): escapar observaciones en la tabla
docs(despliegue): agregar procedimiento de rollback
```

## Pull Request

1. Subir la rama: `git push -u origin feature/mi-funcionalidad`.
2. Abrir el PR hacia `develop`.
3. Completar la descripción: qué cambia, cómo probarlo y capturas si aplica.
4. Verificar que los tres jobs del pipeline estén en verde.
5. Solicitar revisión a otro integrante.
6. Fusionar con `--no-ff` para conservar la evidencia de la rama.

## Reglas de seguridad

- Nunca versionar `.env`, claves, tokens ni capturas con credenciales.
- Usar `.env.example` para documentar variables nuevas.
- Si una credencial se expone, rotarla de inmediato.

## Verificación antes de subir

```bash
cp .env.example .env          # solo si no existe
bash scripts/check-secrets.sh
find . -name '*.php' -exec php -l {} \;
docker compose config --quiet
```
