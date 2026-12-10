# 01 · Propuesta y entornos

## 1. Contexto del emprendimiento

**El Jardín – Restaurante** es un emprendimiento gastronómico ubicado en la Plaza de Armas de Cusco. Su propuesta se basa en cocina saludable, opciones vegetarianas y veganas, jugos naturales y café de especialidad. Atiende a público local y turistas en horario continuado.

## 2. Problemática operativa actual

| Problema | Impacto |
|---|---|
| Reservas tomadas por teléfono y WhatsApp sin registro único | Pérdida de reservas y dobles asignaciones |
| Mensajes de clientes dispersos en redes sociales | Respuestas tardías y fuera de horario |
| Carta y horarios desactualizados | Información inconsistente entre canales |
| Falta de indicadores de ocupación | Decisiones de compras y personal sin datos |
| Sin respaldo digital del histórico de reservas | Imposibilidad de fidelizar clientes |

## 3. Alcance del Puesto de Trabajo Digital

El puesto de trabajo digital comprende:

1. **Presencia web oficial** con identidad del restaurante (inicio, carta, experiencias, contacto).
2. **Motor de reservas** con validación de datos, código de confirmación, control de duplicados y envío de correo.
3. **Canal de contacto** con almacenamiento de mensajes y marcado de leídos.
4. **Panel administrativo** con autenticación, sesión segura, protección CSRF y gestión de reservas/mensajes.
5. **Operación automatizada**: contenedores, inicialización de base de datos, healthcheck y pipeline CI/CD.
6. **Documentación técnica y manual de incidencias**.

Fuera de alcance en esta entrega: pasarela de pagos, facturación electrónica, aplicación móvil nativa y fidelización por puntos.

## 4. Requisitos técnicos

### Funcionales

- RF-01: el visitante puede consultar carta, experiencias y contacto en 4 idiomas.
- RF-02: el visitante puede reservar indicando fecha, hora, personas y datos de contacto.
- RF-03: el sistema genera un código único y evita reservas duplicadas en la misma franja.
- RF-04: el administrador autenticado puede confirmar o cancelar reservas.
- RF-05: el administrador puede leer y marcar mensajes de contacto.
- RF-06: el sistema expone su estado mediante `health.php`.

### No funcionales

| Requisito | Criterio |
|---|---|
| Disponibilidad | ≥ 99 % en horario de atención; healthcheck cada 15 s |
| Rendimiento | Respuesta < 1 s en páginas públicas (sin imágenes externas) |
| Seguridad | Credenciales fuera del repositorio, `password_hash`, CSRF, cookies `HttpOnly`/`SameSite` |
| Reproducibilidad | Despliegue idéntico con `docker compose up` |
| Trazabilidad | Historial de commits, ramas y versiones etiquetadas |
| Recuperación | Restauración de datos desde volumen/backup en < 30 min |

## 5. Entornos

| Entorno | Propósito | Infraestructura | Datos |
|---|---|---|---|
| **Desarrollo** | Programación y pruebas locales | XAMPP (Apache + PHP 8.0/8.3) + SQL Server local | Datos de prueba |
| **Pruebas / CI** | Validación automática de cada cambio | GitHub Actions + Docker Compose efímero | Base creada desde `database.sql` |
| **Producción** | Operación real del restaurante | Docker Compose (web + SQL Server) con volumen persistente | Datos reales + backups |

### Gestión de configuración

- Toda la configuración se inyecta por variables de entorno.
- `.env.example` documenta las claves; `.env` contiene los valores reales y está en `.gitignore`.
- En Docker Compose, `DB_SERVER` se fuerza a `db` (nombre del servicio) sin modificar el `.env` local.
- En CI se usa una copia de `.env.example`, nunca secretos reales.

### Políticas básicas de operación

- **Acceso:** solo el administrador autenticado accede al panel.
- **Secretos:** rotación de claves ante cualquier exposición; prohibido versionar `.env`.
- **Backups:** respaldo diario del volumen `mssql-data` y antes de cada despliegue.
- **Cambios:** todo cambio pasa por rama `feature/*`, Pull Request y pipeline en verde.
- **Incidentes:** registro en el issue tracker con fecha, impacto y acción correctiva.
