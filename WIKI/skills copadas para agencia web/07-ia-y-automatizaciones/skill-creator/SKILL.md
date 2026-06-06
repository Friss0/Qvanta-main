---
name: skill-creator
description: Sistema para crear, editar, testear y optimizar skills de Claude Code desde cero — activar cuando el usuario quiera crear una nueva skill, mejorar una skill existente, diseñar el SKILL.md de una skill, o necesite ayuda para estructurar instrucciones para Claude
---

# Skill Creator

**Source:** https://github.com/anthropics/skills/tree/main/skills/skill-creator

## Qué hace

Guía a Claude a través de un proceso iterativo para construir skills de Claude Code de alta calidad: desde capturar la intención del usuario, redactar el SKILL.md, testearlo, evaluar los resultados, y refinarlo hasta que funcione como se espera.

## Cuándo activar

- El usuario quiere crear una skill nueva desde cero
- El usuario quiere editar o mejorar una skill existente
- El usuario necesita estructurar instrucciones para Claude en formato skill
- El usuario quiere optimizar el campo `description` de una skill para que se active correctamente

## Workflow

### 1. Capturar intención

Antes de escribir nada, entender:
- ¿Qué debe hacer la skill?
- ¿Cuándo se activa? ¿Cuál es el trigger natural?
- ¿Qué output se espera?
- ¿Se necesitan test cases?

### 2. Entrevistar y investigar

Preguntar sobre:
- Casos borde y excepciones
- Formatos de input/output esperados
- Criterios de éxito concretos
- Dependencias de otras herramientas o contexto

### 3. Redactar el SKILL.md

Estructura mínima de un SKILL.md:

```markdown
---
name: nombre-de-la-skill
description: Una línea específica de cuándo activar — incluir palabras clave que el usuario usaría naturalmente
---

# Nombre de la Skill

## Qué hace
[Descripción clara del propósito]

## Workflow
[Pasos concretos que Claude debe seguir]

## Reglas
[Restricciones, formatos, comportamientos obligatorios]

## Ejemplos
[Input → Output esperado]
```

**Límite recomendado:** 500 líneas. Más largo = más ruido = peor performance.

### 4. Testear

Crear prompts de prueba realistas y correrlos:
- **Con la skill activa**: ¿responde como se diseñó?
- **Sin la skill**: ¿cuál es el baseline?

### 5. Evaluar

Revisar cualitativamente:
- ¿El output cumple los criterios de éxito?
- ¿Hay casos donde falla o se activa cuando no debería?

### 6. Mejorar

Al refinar, priorizar mejoras **generalizables**, no overfitting a ejemplos puntuales.

Preguntas clave:
- ¿Por qué falló? ¿Es un problema de instrucción o de descripción/trigger?
- ¿La instrucción explica el *por qué* además del *qué*?
- ¿Se puede simplificar sin perder calidad?

### 7. Optimizar el description

El campo `description` es el trigger. Debe:
- Incluir las palabras que el usuario usaría naturalmente
- Ser específico (evitar "úsame siempre")
- Mencionar el caso de uso principal en la primera frase

## Principios de diseño

| Principio | Descripción |
|---|---|
| **Explica el por qué** | No solo digas qué hacer — explica la razón detrás de cada instrucción |
| **Lean by default** | Empezar simple y agregar complejidad solo si los tests lo justifican |
| **Generalizar** | Mejorar a partir de patrones, no de ejemplos puntuales |
| **Human review early** | Involucrar al usuario antes de muchas iteraciones automáticas |

## Formato recomendado para skills de esta biblioteca

```markdown
---
name: nombre-en-kebab-case
description: Cuándo activar — usar palabras clave del usuario, ser específico, primera frase = caso de uso principal
---

# Nombre Legible

**Source:** https://link-al-repo-o-fuente (si aplica)

## Propósito
[Una o dos oraciones]

## Cuándo usar
[Lista de triggers concretos]

## Workflow o instrucciones
[Pasos o reglas]

## Ejemplos (opcional)
[Input → Output]
```

## Checklist antes de guardar una skill

- [ ] El `name` está en kebab-case
- [ ] El `description` menciona cuándo activar con palabras clave naturales
- [ ] La skill explica el *por qué* detrás de sus instrucciones
- [ ] Tiene menos de 500 líneas
- [ ] Fue testeada al menos una vez antes de guardar
- [ ] Está en la subcarpeta correcta de la biblioteca
