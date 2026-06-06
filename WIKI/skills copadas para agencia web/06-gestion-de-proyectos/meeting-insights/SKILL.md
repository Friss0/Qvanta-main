---
name: meeting-insights
description: Analyzes meeting transcripts to reveal communication patterns and behavioral insights — activate when user has meeting recordings or transcripts to analyze
---

# Meeting Insights Analyzer

**Source:** https://github.com/ComposioHQ/awesome-claude-skills/tree/master/meeting-insights-analyzer

## Propósito

Transforma transcripciones de reuniones en feedback accionable sobre comunicación y liderazgo.

## Formatos de transcript soportados

`.txt`, `.md`, `.vtt`, `.srt`, `.docx`

## Fuentes compatibles

Zoom, Google Meet, Granola, Otter.ai, y otros servicios de transcripción.

## Proceso de análisis

1. **Descubrir** transcripciones disponibles en carpeta local
2. **Clarificar** qué quiere aprender el usuario
3. **Identificar patrones** con ejemplos y timestamps
4. **Proveer ejemplos específicos** con contexto, impacto, y alternativas
5. **Síntesis** en recomendaciones accionables

## Áreas de análisis

### Evasión de conflicto
- Hedging: "maybe", "kind of", "I guess"
- Frases indirectas
- Cambios de tema durante momentos tensos
- Problemas que quedan sin resolver

### Patrones de habla
- % de tiempo hablando cada participante
- Frecuencia de interrupciones
- Longitud de turnos
- Ratio preguntas/afirmaciones

### Calidad de escucha
- Referencias a puntos anteriores de otros
- Parafraseo de ideas ajenas
- Preguntas de clarificación

### Estilo de liderazgo
- Enfoque en toma de decisiones
- Manejo de desacuerdos
- Inclusión de participantes
- Claridad de action items

## Cómo empezar

1. Guardar transcripciones en una carpeta (ej: `reuniones/`)
2. Pedir análisis: "Analizá el transcript de la reunión del martes"
3. Especificar qué patrones explorar o dejar que el skill detecte los más relevantes

## Outputs útiles

- Ejemplos timestampeados de cada patrón
- Comparación de métricas entre múltiples reuniones
- Materiales concretos para performance reviews
- Plan de mejora en áreas específicas

## Instalación

```bash
# Clonar y copiar skill
git clone https://github.com/ComposioHQ/awesome-claude-skills.git
cp -r awesome-claude-skills/meeting-insights-analyzer .claude/skills/meeting-insights
```
