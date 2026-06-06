---
name: video-prompting
description: Creates and refines prompts for AI video generation models (Sora, Veo, LTX, etc.) — activate when user wants to generate video with AI tools
---

# Video Prompting Skill

**Source:** https://github.com/Square-Zero-Labs/video-prompting-skill

## Propósito

Ayudar a crear y refinar prompts para modelos de generación de video text-to-video e image-to-video, con soporte para múltiples plataformas.

## Modelos soportados

- **Sora** (OpenAI)
- **Veo** (Google)
- **LTX Video** (Lightricks)
- Otros modelos compatibles con prompts de texto

## Workflow recomendado

```
Character Sheet → Scene Still → Video Prompt
```

1. **Character Sheet** — Define el personaje con consistencia visual para proyectos largos
2. **Scene Still** — Genera una imagen fija de referencia para la escena
3. **Video Prompt** — Crea el prompt final para el clip de video

## Capacidades clave

- Guías de prompting específicas por modelo (cada plataforma tiene su sintaxis)
- Creación de character sheets para proyectos multi-clip
- Identity sheets para referencia fotorrealista de personas reales
- Mantenimiento de consistencia visual entre clips

## Estructura de un buen prompt de video

```
[Sujeto/Personaje] + [Acción] + [Entorno] + [Cámara/Movimiento] + [Estilo/Mood] + [Iluminación]
```

Ejemplo:
> "A young woman in a flowing white dress walks slowly through a sunlit wheat field at golden hour, camera tracking shot from behind, cinematic, soft warm light"

## Tips por modelo

**Sora:** Enfatiza movimiento de cámara y física realista
**Veo:** Describe escenas con mucho detalle atmosférico
**LTX:** Funciona bien con descripciones de estilo cinematográfico

## Para proyectos de agencia

Util para crear demos visuales para clientes, videos de presentación de sitios web, o contenido para campañas de paid media.
