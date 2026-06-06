---
name: prompt-engineering
description: Técnicas avanzadas de prompt engineering y comunicación con agentes LLM — activar cuando estés diseñando prompts, optimizando instrucciones para Claude, o construyendo sistemas de agentes
---

# Prompt Engineering & Agent Communication

**Source:** https://github.com/NeoLabHQ/context-engineering-kit/tree/master/plugins/customaize-agent/skills/prompt-engineering

## Patrones fundamentales

### 1. Few-Shot Learning
Enseñar con 2-5 ejemplos de input → output en lugar de reglas.

```
Convierte el precio al formato correcto:
Input: 1500    → Output: $1.500,00
Input: 89.9    → Output: $89,90
Input: 12000   → Output: $12.000,00
Ahora: 4750
```

### 2. Chain-of-Thought
Pedir razonamiento paso a paso mejora precisión analítica 30-50%.

```
Analizá este problema paso a paso antes de responder...
```

### 3. Prompt Optimization
- Testear variantes (A/B prompts)
- Validar con edge cases extremos
- Iterar desde lo simple hacia lo complejo

### 4. Template Systems
Estructuras reutilizables con variables:

```
Rol: [ROL]
Tarea: [TAREA]
Contexto: [CONTEXTO]
Formato de output: [FORMATO]
Restricciones: [RESTRICCIONES]
```

### 5. System Prompt Design
Jerarquía de instrucciones:
```
System context → Task → Examples → Input → Output format
```

## Principios para agentes

### El contexto es recurso compartido
Tu prompt compite por espacio con instrucciones del sistema, historial de conversación, y metadata. Cada token tiene costo.

### Default: concisión
Asumí que Claude ya sabe; cuestioná el costo de cada párrafo.

### Libertad vs. rigidez según la tarea

| Tipo de tarea | Enfoque |
|---|---|
| Flexible, creativa | Guía amplia ("open field") |
| Error-prone, crítica | Script rígido ("narrow bridge") |
| Análisis o exploración | Chain-of-thought libre |
| Output estructurado | Template + ejemplos |

## Técnicas de compliance (de menos a más persuasivo)

| Técnica | Ejemplo | Efecto |
|---|---|---|
| Authority | "SIEMPRE hacé X" | +fuerte cumplimiento |
| Commitment | "Anunciá antes de empezar" | Fuerza seguimiento |
| Scarcity | "Solo hacé esto una vez" | Evita repetición |
| Social proof | "Los mejores modelos hacen..." | Alineación implícita |
| Unity | "Trabajemos juntos para..." | Colaboración |

**Evitar:**
- Liking para compliance (crea sycophancy)
- Reciprocity en exceso

## Estructura recomendada para prompts de agente

```xml
<system>
  Rol y responsabilidades globales.
  Comportamientos que NUNCA deben cambiar.
</system>

<task>
  Descripción precisa de la tarea.
  Criterios de éxito medibles.
</task>

<examples>
  [input] → [output ideal]
</examples>

<constraints>
  Lo que NO debe hacer.
  Límites de scope.
</constraints>

<output_format>
  Estructura exacta del resultado esperado.
</output_format>
```

## Anti-patrones comunes

- Instrucciones ambiguas que permiten múltiples interpretaciones válidas
- Más de una "prioridad más alta" en el prompt
- Mezclar definición de rol con instrucciones de tarea
- Prompts que crecen sin nunca auditarse
