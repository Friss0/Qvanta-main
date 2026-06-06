---
name: avoid-ai-writing
description: Audits and rewrites content to eliminate AI-generated writing patterns — activate when writing copy, blog posts, emails, LinkedIn posts, or any client-facing content
---

# Avoid AI Writing (v3.3.1)

**Source:** https://github.com/conorbronsdon/avoid-ai-writing

## Two Modes

- **Rewrite mode** (default): Identifica AI-isms, reescribe el texto completo, resume cambios
- **Detect mode**: Solo marca los problemas, deja que el escritor decida

## Qué se detecta y corrige

### Vocabulario por tiers
- **Tier 1 (siempre reemplazar):** delve, leverage, robust, seamless, synergy, transformative, cutting-edge, innovative, holistic, streamline, foster, realm, groundbreaking, pivotal, nuanced, embark, commendable, beacon, elevate, empower
- **Tier 2 (flaggear si 2+ aparecen juntas):** harness + navigate, craft + journey, dive into + explore
- **Tier 3 (flaggear solo si se repite mucho):** significant, innovative, dynamic

### Problemas estructurales
- Em dashes excesivos (>1 por 1.000 palabras)
- Bold overuse para enfatizar todo
- Emojis en headers de contenido formal
- Párrafos y oraciones de longitud uniforme (robot-like)
- Atribuciones vagas sin fuente
- Frases template con slots genéricos

### Patrones de oraciones
- Hedging: "perhaps", "could potentially", "it's worth noting"
- Intensificadores vacíos: "truly", "genuinely", "incredibly"
- Concesiones falsas: "While X is impressive, Y remains..."
- Preguntas retóricas como transición
- Chatbot artifacts: "I hope this helps!", "Great question!"

### Problemas de ritmo
- Pacing metrónomo (oraciones de misma longitud)
- Synonym cycling (usar sinónimos artificialmente)
- Copula avoidance: "serves as" en lugar de "is"
- Uniformidad excesivamente pulida que borra personalidad

## Perfiles de contexto

| Contexto | Nivel de estrictez |
|---|---|
| LinkedIn | Moderado (algunos patrones aceptables) |
| Blog técnico | Alto |
| Email a inversores | Muy alto |
| Documentación | Moderado |
| Escritura casual | Bajo |

## Prioridades de corrección

- **P0 (credibility killers):** "As of my last update", "I don't have real-time data"
- **P1 (olor obvio a AI):** palabras Tier 1, concesiones falsas, structure monotonía
- **P2 (polish):** conclusiones genéricas, rhythm issues

## Principio clave

"Structure is the #1 detection signal." La escritura humana tiene variación, voz y especificidad. No es neutral, no está en plantilla, no hace hedging constante.
