---
name: remotion-best-practices
description: Guías de mejores prácticas para creación de video en React con Remotion — activar en cualquier pregunta o tarea que involucre Remotion, composiciones de video, animaciones programáticas o renderizado de video con React
---

# Remotion Best Practices

**Source:** https://github.com/anthropics/skills/pull/769 (PR pendiente de merge)

## Propósito

Skill oficial para Claude Code con 39 áreas de mejores prácticas para crear video con React usando la librería Remotion. Se activa automáticamente cuando trabajás con preguntas o código relacionado a Remotion.

## Áreas cubiertas (39 temas)

### Core
- **3D** — efectos tridimensionales en composiciones
- **Animations** — timing, easing, interpolaciones
- **Audio** — sincronización, ducking, mezcla de pistas
- **Audio visualization** — visualizadores reactivos al audio
- **Compositions** — estructura de proyectos y secuencias
- **Timing** — frame-accurate timing y sequencing

### Media
- **Captions** — subtítulos y captions en video
- **Charts** — gráficos animados
- **GIFs** — integración y optimización
- **Images** — carga y animación de imágenes
- **Videos** — embeber y sincronizar video

### Features avanzados
- **Extract-frames** — extracción de frames individuales
- **FFmpeg** — integración con FFmpeg para procesamiento
- **Fonts** — tipografía custom en renders
- **Light leaks** — efectos de luz cinematográficos
- **Lottie** — integración de animaciones Lottie/After Effects
- **Maps** — mapas animados
- **Measuring DOM** — medir nodos y texto en composiciones
- **Parameters** — props y parámetros de composición
- **Sequencing** — secuencias y transiciones entre escenas
- **SFX** — efectos de sonido
- **Subtitles** — subtítulos programáticos
- **Tailwind** — integración con Tailwind CSS
- **Text animations** — animaciones de texto frame-accurate
- **Transitions** — transiciones entre composiciones
- **Transparent videos** — video con canal alpha
- **Trimming** — corte y edición programática
- **Voiceover** — integración de narración/voz

## Cuándo usar Remotion

- Videos programáticos que cambian con datos
- Animaciones data-driven (dashboards, reportes, estadísticas)
- Contenido de redes sociales generado en escala
- Demos de producto o explainer videos

## Para tu negocio

Si ofrecés paid media o contenido para clientes, Remotion permite:
- Generar variaciones de video en escala (diferentes copy, imágenes, CTAs)
- Crear reportes de campaña visualmente atractivos como video
- Automatizar la producción de contenido para redes sociales

## Instalación

```bash
# Pendiente de merge en el repo oficial
# Seguir el PR: https://github.com/anthropics/skills/pull/769

# Instalación manual del PR:
git clone https://github.com/anthropics/skills.git
cd skills
git fetch origin pull/769/head:remotion-pr
git checkout remotion-pr
cp -r skills/remotion-best-practices .claude/skills/
```

**Nota:** Este skill está en PR abierto al 22/04/2026. Verificar si ya fue mergeado antes de instalar.
