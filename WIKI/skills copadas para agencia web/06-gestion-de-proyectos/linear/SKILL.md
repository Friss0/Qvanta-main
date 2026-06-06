---
name: linear
description: Manages Linear issues, projects, and team workflows — activate when user mentions Linear, issues, sprints, or project tracking in Linear
---

# Linear Skill (v3.2.0)

**Source:** https://github.com/wrsmith108/linear-claude-skill

## Requisitos

- Linear account con API key
- MCP tools de Linear configurados (preferido), o Linear CLI, o scripts helper

## Seguridad

NUNCA exponer la API key con `echo $LINEAR_API_KEY`. Usar `varlock load` para validar.

## Capacidades

- Crear y actualizar issues con criterios de aceptación
- Gestionar proyectos e iniciativas
- Actualizar estados y agregar comentarios
- Aplicar labels basados en dominio
- Subir imágenes a issues
- Búsqueda y filtrado de issues

## Estructura obligatoria de un issue

Todo issue DEBE incluir:

1. **Descripción con Acceptance Criteria:**
```markdown
## Acceptance Criteria
- [ ] Criterio concreto y testeable 1
- [ ] Criterio concreto y testeable 2
```

2. **Labels:** exactamente 1 tipo + 1-2 de dominio
3. **Proyecto asignado**
4. **El proyecto debe estar vinculado a una iniciativa**

## Labels de tipo

- `feature` — nueva funcionalidad
- `bug` — corrección
- `refactor` — mejora técnica sin nuevo comportamiento
- `chore` — mantenimiento, configuración
- `spike` — investigación técnica

## Flujo de trabajo

1. Crear iniciativa primero
2. Crear proyecto vinculado a la iniciativa
3. Poner proyecto en estado "planned"
4. Crear issues dentro del proyecto
5. Validar descripción antes de crear

## Prioridad de herramientas

1. MCP tools (preferido)
2. Linear CLI via Bash
3. Helper scripts para operaciones bulk

## Comando de validación

```bash
npm run ops -- validate-description --stdin < issue-description.md
npm run ops -- help
```
