---
name: n8n-skills
description: 7 skills complementarias para construir workflows de n8n production-ready con Claude Code y el servidor MCP n8n-mcp — activar en cualquier tarea relacionada a n8n, automatizaciones de workflow, o integración de nodos
---

# n8n Skills

**Source:** https://github.com/czlonkowski/n8n-skills

## Propósito

Conjunto de 7 skills que enseñan a Claude cómo construir workflows de n8n correctamente: sintaxis, configuración de nodos, patrones arquitecturales, y debugging de errores de validación. Funciona junto al servidor MCP `n8n-mcp`.

## Las 7 skills

| Skill | Propósito | Prioridad |
|---|---|---|
| **n8n-mcp-tools-expert** | Uso correcto de tools MCP, formatos de nodeType, perfiles de validación | Más alta |
| **n8n-expression-syntax** | Sintaxis de expresiones, variables core (`$json`, `$node`, `$now`, `$env`) | Alta |
| **n8n-workflow-patterns** | 5 patrones arquitecturales probados con ejemplos reales | Alta |
| **n8n-validation-expert** | Interpretar y corregir errores de validación | Alta |
| **n8n-node-configuration** | Configuración operation-aware de nodos | Media |
| **n8n-code-javascript** | JavaScript en Code nodes — patrones de acceso a datos | Media |
| **n8n-code-python** | Python en Code nodes — con limitaciones de standard library | Media |

## Cómo se activan

Las skills se activan automáticamente según el tipo de query. Para un workflow "webhook → procesamiento → Slack", Claude activa en secuencia:

```
Workflow Patterns → MCP Tools → Node Configuration → JavaScript → Expression Syntax → Validation
```

## Sintaxis de expresiones n8n (referencia rápida)

```javascript
// Acceder al item actual
{{ $json.fieldName }}
{{ $json["field with spaces"] }}

// Referenciar nodo anterior
{{ $node["Nombre del Nodo"].json.campo }}

// Variables globales
{{ $now }}              // Timestamp actual
{{ $env.VARIABLE }}     // Variable de entorno
{{ $workflow.id }}      // ID del workflow

// Iteración
{{ $items("Nodo").length }}
{{ $items("Nodo")[0].json.campo }}
```

## Patrones arquitecturales principales

1. **Trigger → Transform → Output** — el más simple, una sola cadena
2. **Fan-out** — un trigger dispara múltiples ramas paralelas
3. **Merge** — múltiples fuentes convergen en un nodo
4. **Error handling** — bifurcación en rama de errores con notificación
5. **Loop with pagination** — iteración con paginación sobre APIs

## Recursos disponibles

- 525+ nodos de n8n soportados
- 2.653+ templates de workflow de referencia
- 10 patrones probados en producción

## Instalación

```bash
# Opción 1: Plugin directo en Claude Code
/plugin install czlonkowski/n8n-skills

# Opción 2: Marketplace
/plugin marketplace add czlonkowski/n8n-skills

# Opción 3: Manual
git clone https://github.com/czlonkowski/n8n-skills.git
cp -r n8n-skills/.claude/skills/* ~/.claude/skills/
```

## Para tu negocio

Si ofrecés automatizaciones como servicio, esta skill convierte a Claude en un experto en n8n que puede:
- Construir workflows para clientes sin errores de validación
- Integrar cualquiera de los 525+ nodos disponibles (Gmail, Slack, Notion, Airtable, webhooks, etc.)
- Diseñar patrones robustos con manejo de errores desde el principio
- Escribir el código JavaScript/Python de nodos complejos correctamente a la primera
