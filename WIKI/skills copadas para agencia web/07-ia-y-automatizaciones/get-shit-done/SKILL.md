---
name: get-shit-done
description: Meta-sistema de ejecución por fases con sub-agentes paralelos para construir features completas sin degradación de calidad — activar cuando tenés un proyecto grande o una feature compleja para implementar
---

# Get Shit Done (GSD)

**Source:** https://github.com/gsd-build/get-shit-done

## Propósito

Sistema de context engineering que resuelve el problema de "context rot": cuando Claude pierde calidad a medida que el contexto se llena. GSD ejecuta trabajo complejo en **ventanas de contexto frescas y paralelas**, manteniendo calidad de principio a fin.

Compatible con: Claude Code, OpenCode, Gemini, Copilot, Cursor, y otros runtimes de AI.

## Ciclo de trabajo

```
Discuss → Plan → Execute → Verify → Ship
```

### 1. Discuss
- Capturar decisiones de implementación y preferencias
- Aclarar requisitos antes de planificar

### 2. Plan
- Investigar enfoques (agente researcher)
- Descomponer en tareas atómicas
- Crear especificaciones XML estructuradas por tarea
- Producir: research docs, requirements, roadmap, state files

### 3. Execute
- Ejecución en **waves paralelas** — cada tarea en contexto fresco de 200k tokens
- Multi-agente: researcher → planner → executor → verifier
- Atomic git commit por tarea completada
- Sin acumulación de conversación entre tareas

### 4. Verify
- Verificación automática contra requisitos
- Protocolos UAT integrados
- Confirmar que los entregables coinciden con lo especificado

### 5. Ship
- Pull request creada desde trabajo verificado

## Artefactos producidos

```
project/
├── .gsd/
│   ├── research.md        # Enfoques investigados
│   ├── requirements.md    # Requisitos capturados
│   ├── roadmap.md         # Plan de tareas
│   └── state.json         # Estado actual del proyecto
└── [implementación]
```

## Cuándo usarlo

- Features con 5+ tareas interdependientes
- Proyectos donde la calidad degrada al final
- Trabajo que requiere múltiples especialidades (backend + frontend + tests)
- Cuando el contexto de la conversación ya está muy cargado

## Cuándo NO usarlo

- Tareas simples de 1-3 pasos
- Fixes de bugs pequeños
- Preguntas o exploración de código

## Instalación

```bash
git clone https://github.com/gsd-build/get-shit-done.git
cp -r get-shit-done/.claude/skills/gsd .claude/skills/
```
