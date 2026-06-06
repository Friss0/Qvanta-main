# SCHEMA — Constitución del Wiki

Este archivo define cómo funciona el wiki. Leer después de `context.md` y antes de actuar.

---

## Arquitectura de Capas

| Capa | Carpeta | Dueño | Regla |
|---|---|---|---|
| 1 — Fuentes brutas | `SOURCES/` | Usuario | LLM **solo lee**, nunca modifica. Nombrar: `YYYY-MM-DD-descripcion.md` |
| 2 — Wiki generada | `WIKI/` | LLM | El LLM genera y mantiene todo. El usuario lee, no escribe directamente. |
| 3 — Sistema y navegación | `SYSTEM/` | Co-evoluciona | Actualizar cuando cambien las reglas del sistema. |

---

## Operaciones

### INGEST — absorber fuente nueva
Cuando el usuario comparte info directamente o hay algo nuevo en `SOURCES/`:
1. Leer el archivo fuente o la info proporcionada.
2. Identificar qué páginas del `WIKI/` son afectadas.
3. Actualizar esas páginas (o crear nuevas si hace falta).
4. Agregar `[[wikilinks]]` para mantener la red conectada.
5. Si se crea página nueva → agregarla a `SYSTEM/index.md` y linkear desde el hub correspondiente.
6. Registrar en `SYSTEM/log.md`: `## [YYYY-MM-DD] ingest | resumen`.

### NEW-CLIENT — onboarding de cliente nuevo
1. Crear `WIKI/CLIENTES/[NombreCliente].md` usando el template `WIKI/CLIENTES/_template.md`.
2. Agregar a `SYSTEM/index.md` bajo "Clientes".
3. Linkear desde `WIKI/Agencia.md` tabla de clientes activos.
4. Si hay proyecto asociado → ejecutar NEW-PROJECT.
5. Registrar en `SYSTEM/log.md`.

### NEW-PROJECT — apertura de proyecto
1. Crear `WIKI/PROYECTOS/[NombreProyecto].md` usando `WIKI/PROYECTOS/_template.md`.
2. Linkear desde la página del cliente correspondiente.
3. Agregar a `SYSTEM/index.md` bajo "Proyectos".
4. Actualizar `WIKI/Agencia.md`: tabla de proyectos activos y estado del pipeline.
5. Registrar en `SYSTEM/log.md`.

### CLOSE-PROJECT — cierre de proyecto
1. Actualizar estado en la página del proyecto a "Cerrado".
2. Mover el link en `index.md` de Activos a Histórico.
3. Completar la sección "Retrospectiva" en la página del proyecto.
4. Actualizar `WIKI/Agencia.md` y `WIKI/FINANZAS/Hub.md`.
5. Registrar en `SYSTEM/log.md`.

### QUERY — responder pregunta sobre la agencia
1. Identificar páginas relevantes en `SYSTEM/index.md`.
2. Leer esas páginas y sintetizar la respuesta.
3. Si la respuesta revela un patrón → documentarlo en `WIKI/Agencia.md` sección "Patrones detectados".

### SESSION-CLOSE — cierre de sesión (OBLIGATORIO al terminar)
Al finalizar cualquier sesión de trabajo:
1. Actualizar `SYSTEM/context.md`: qué se hizo, hilos abiertos, qué sigue.
2. Agregar entrada en `SYSTEM/sessions.md`: fecha, foco, decisiones clave, estado al cerrar.
3. Registrar cambios relevantes en `SYSTEM/log.md`.

### LINT — mantenimiento periódico (cada 2 semanas)
- Buscar referencias rotas: `[[página]]` sin archivo correspondiente.
- Buscar páginas huérfanas: sin links entrantes.
- Detectar info stale: proyectos activos ya terminados, datos contradictorios.
- **El LLM propone qué eliminar; el usuario aprueba antes de borrar.**
- Registrar en `SYSTEM/log.md`: `## [YYYY-MM-DD] lint | resumen`.

---

## Convenciones

| Elemento | Formato |
|---|---|
| Wikilinks | `[[Nombre exacto de página]]` |
| Fechas | YYYY-MM-DD |
| Estado de tareas | `[ ]` pendiente · `[x]` completado |
| Estado de proyectos | Propuesta / En curso / Review / Cerrado |
| Estado de clientes | Activo / Pausado / Cerrado |
| Archivos en SOURCES/ | `YYYY-MM-DD-descripcion.md` |
| Páginas nuevas | Siempre agregar a `index.md` + linkear desde hub correspondiente |
| Entradas de log | `## [YYYY-MM-DD] operacion \| resumen` |
