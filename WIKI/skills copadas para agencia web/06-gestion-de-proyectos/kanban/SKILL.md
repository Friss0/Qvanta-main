---
name: kanban
description: Manages a markdown-based Kanban board with task cards as .md files — activate when discussing tasks, boards, project progress, or asking to track work
---

# Kanban Skill

**Source:** https://github.com/mattjoyce/kanban-skill

## Propósito

Tablero Kanban basado en markdown — sin base de datos, sin servidor. Cada tarjeta es un archivo `.md` en la carpeta `kanban/`.

## Estructura de carpetas

```
kanban/
├── backlog/
├── todo/
├── doing/
├── done/
└── archive/
```

## Flujo de estados

```
backlog → todo → doing → done → archive
```

## Formato de una tarjeta (YAML frontmatter)

```markdown
---
id: CARD-001
title: Crear página de servicios
status: doing
priority: high
assignee: facu
due_date: 2026-05-01
tags: [web, cliente-xyz]
blocked_by: [CARD-000]
---

Descripción de la tarea.

## Criterios de completado
- [ ] Diseño aprobado por cliente
- [ ] Contenido redactado
- [ ] Responsive verificado
```

## Campos de metadata

| Campo | Valores | Descripción |
|---|---|---|
| `status` | backlog, todo, doing, done, archive | Estado actual |
| `priority` | high, medium, low | Prioridad |
| `assignee` | nombre | Asignado a |
| `due_date` | YYYY-MM-DD | Fecha límite |
| `tags` | lista | Etiquetas |
| `blocked_by` | lista de IDs | Dependencias |

## Comandos útiles

```bash
# Ver tablero completo
bash kanban/show-board.sh

# Buscar por tag
bash kanban/search-tags.sh "cliente-xyz"

# Búsqueda full-text
bash kanban/search.sh "página de servicios"

# Ver bloqueadas
bash kanban/show-blocked.sh
```

## Comportamiento de Claude

Claude activará esta skill automáticamente cuando:
- Hablés de tareas o el tablero
- Quieras mover tarjetas de estado
- Necesités ver el progreso del proyecto
- Crees nuevas tareas

## Instalación

```bash
git clone https://github.com/mattjoyce/kanban-skill.git
cp -r kanban-skill/.claude/skills/kanban .claude/skills/
```
