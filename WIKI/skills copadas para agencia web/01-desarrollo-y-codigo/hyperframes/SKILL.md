---
name: hyperframes
description: Crea videos MP4 programáticamente escribiendo HTML — activar cuando necesitás producir video con animaciones, motion graphics, captions, TTS, o convertir una URL en video
---

# HyperFrames

**Sources:**
- Framework core: https://github.com/heygen-com/hyperframes
- Student kit (12 proyectos de ejemplo): https://github.com/nateherkai/hyperframes-student-kit

## Propósito

"Write HTML. Render video. Built for agents."

HyperFrames convierte archivos HTML en videos MP4. Sin React, sin build steps complejos: cada composición es un HTML con una timeline GSAP pausada en `window.__timelines`. Diseñado explícitamente para flujos no-interactivos y agentes de AI.

## Stack

- HTML puro (no React, no Next.js)
- GSAP para animaciones de timeline
- Lottie, CSS, Three.js (soportados)
- Hyperframes CLI para preview y render
- Docker para render en producción

## 7 Slash commands / skills incluidas

| Skill | Qué hace |
|---|---|
| `/hyperframes` | Autoría de composiciones, captions, TTS, animación reactiva a audio |
| `/hyperframes-cli` | Comandos de CLI: init, preview, render, transcription |
| `/hyperframes-registry` | Instalación de bloques y componentes pre-hechos |
| `/gsap` | Patrones de animación y timelines |
| `/short-form-video` | Workflow completo talking-head + motion graphics |
| `/website-to-hyperframes` | Convierte cualquier URL en un video |
| `/make-a-video` | Workflow simplificado para empezar |

## Formatos de video soportados

- Vertical 9:16 (Reels, TikTok, Stories)
- Horizontal 16:9 (YouTube, presentaciones)
- Cuadrado 1:1 (posts de LinkedIn, Instagram)
- Cualquier dimensión custom

## Workflow básico

```bash
# 1. Inicializar proyecto
hyperframes init mi-video

# 2. Editar el HTML de composición
# src/composition.html — definir animaciones con GSAP

# 3. Preview en vivo con hot-reload
hyperframes preview

# 4. Render final
hyperframes render --quality high

# Output: video.mp4
```

## Estructura de una composición

```html
<!DOCTYPE html>
<html>
<head>
  <!-- assets, fuentes, estilos -->
</head>
<body>
  <!-- elementos visuales -->
  <div class="texto-animado">Tu mensaje aquí</div>

  <script>
    // Timeline GSAP pausada — HyperFrames la controla
    window.__timelines = [
      gsap.timeline({ paused: true })
        .from(".texto-animado", { opacity: 0, y: 30, duration: 0.5 })
        .to(".texto-animado", { opacity: 0, delay: 2 })
    ];
  </script>
</body>
</html>
```

## Student Kit — 12 proyectos de ejemplo

El repo `hyperframes-student-kit` incluye 12 composiciones terminadas para aprender:
- Short-form videos con talking head
- Motion graphics para redes sociales
- Videos con audio sincronizado y captions
- Animaciones de texto estilo viral

## Para tu negocio

Casos de uso directos para una agencia:

| Caso | Cómo |
|---|---|
| Demos para clientes | `/website-to-hyperframes` convierte su web actual en video comparativo |
| Contenido para paid media | Producir variaciones de video ad en escala, cambiando copy y assets |
| Reportes de campaña | Visualizar métricas como motion graphics |
| Presentaciones de propuesta | Video-propuesta más impactante que un PDF |

## Ventajas vs Remotion

- Más simple (HTML puro vs React)
- Sin build step para preview
- Mejor para agentes no-interactivos
- Remotion es mejor para proyectos de React existentes

## Licencia

Apache 2.0 — uso comercial libre, sin costo por render.

## Instalación

```bash
npm install -g @heygen/hyperframes
# o
npx @heygen/hyperframes init

# Skills para Claude Code:
git clone https://github.com/heygen-com/hyperframes.git
cp -r hyperframes/.claude/skills/* .claude/skills/
```
