# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Agencia Hub — Punto de Entrada

Sos el agente de esta agencia. **Leer en este orden antes de cualquier acción:**

1. `SYSTEM/context.md` — qué pasó en la ÚLTIMA sesión y qué hilos están abiertos **(SIEMPRE PRIMERO)**
2. `SYSTEM/SCHEMA.md` — cómo funciona este wiki: capas, operaciones y convenciones
3. `WIKI/Agencia.md` — estado actual de la agencia: clientes, finanzas, patrones detectados
4. `SYSTEM/index.md` — mapa completo de todas las páginas (leer para saber qué existe antes de buscar)
5. `SYSTEM/sessions.md` — historial de sesiones (solo si necesitás contexto histórico adicional)

---

## Carpetas

| Carpeta | Dueño | Regla |
|---|---|---|
| `SOURCES/` | Usuario | LLM **solo lee**, nunca modifica. Inputs crudos. |
| `WIKI/` | LLM | El LLM genera y mantiene todo el contenido. |
| `SYSTEM/` | Co-evoluciona | Actualizar cuando cambien las reglas del sistema. |

---

## Regla de Skills

**SIEMPRE** que el usuario pida algo relacionado a proyectos, construcción, código o implementación: leer `WIKI/skills copadas para agencia web/`, identificar las skills relevantes, cargarlas y ejecutar la tarea aplicando sus parámetros estrictamente. No esperar a que el usuario mencione "skills" — esto es automático.

Esto incluye (pero no se limita a): crear páginas web, armar workflows, escribir código, diseñar sistemas, automatizaciones, integraciones, y cualquier tarea con un output técnico o entregable concreto.

Routing directo por dominio:

| Necesidad | Carpeta a cargar |
|---|---|
| Código frontend / UI | `01-desarrollo-y-codigo/` |
| Sistema de diseño / UX | `02-diseno-ux-ui/` |
| Copywriting / contenido | `03-contenido-y-escritura/` |
| Marketing / ventas | `04-marketing-y-ventas/` |
| Estrategia / posicionamiento | `05-negocio-y-estrategia/` |
| Gestión de proyectos | `06-gestion-de-proyectos/` |
| IA / automatizaciones | `07-ia-y-automatizaciones/` |

---

## Resolución de conflictos

- Si `context.md` contradice `WIKI/`, `context.md` es autoritativo (es el más reciente).
- Si el input del usuario contradice el wiki, ingestar en `SOURCES/` primero y ejecutar operación `INGEST`.
- Si `SCHEMA.md` necesita cambiar, proponer el cambio al usuario antes de modificarlo.

---

## Al iniciar cada sesión

Después de leer `SYSTEM/context.md`, **mencionar activamente los hilos abiertos** (`[ ]`) al usuario y preguntar si hay novedades. Esto garantiza continuidad entre sesiones.

## Al cerrar cada sesión (OBLIGATORIO)

1. Actualizar `SYSTEM/context.md`: qué se hizo, hilos abiertos actualizados, qué sigue.
2. Agregar entrada en `SYSTEM/sessions.md`: fecha, foco, decisiones clave, estado al cerrar.
3. Registrar cambios en `SYSTEM/log.md` con formato: `## [YYYY-MM-DD] operacion | resumen`.

> Las operaciones detalladas (INGEST, NEW-CLIENT, NEW-PROJECT, CLOSE-PROJECT, LINT, etc.) están en `SYSTEM/SCHEMA.md`.

---

## QA Automatizado (Playwright)

Playwright está instalado en `C:\Users\facuc\Desktop\PROYECTOS\qa\` (fuera de Drive para evitar corrupción de node_modules por Google Drive sync).

```bash
cd "C:\Users\facuc\Desktop\PROYECTOS\qa"
npm run test:patricia   # tienda Patricia
npm run test:hatch      # sitio de la agencia
npm test                # todos los proyectos
npm run test:headed     # ver el browser mientras corre
```

**QA loop para agentes:** modificar HTML en Drive → correr tests desde Desktop/PROYECTOS/qa → leer output → corregir → repetir hasta 0 failures. Artefactos de fallo en `C:\Users\facuc\Desktop\PROYECTOS\qa\test-results\`. Skill completo en `WIKI/skills copadas para agencia web/07-ia-y-automatizaciones/playwright-qa/SKILL.md`.

| Proyecto | Comando | Puerto | HTML en Drive |
|---|---|---|---|
| Patricia tienda | `npm run test:patricia` | 3001 | `PROYECTOS/patricia-tienda-deportiva/` |
| Sitio agencia | `npm run test:hatch` | 3002 | `NUESTRA PAGINA WEB/` |
