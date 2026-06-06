---
name: youtube-transcript
description: Downloads transcripts, captions, and subtitles from YouTube videos — activate when user provides a YouTube URL and wants the text content
---

# YouTube Transcript Downloader

**Source:** https://github.com/michalparkola/tapestry-skills/tree/main/youtube-transcript

## Triggers

Activar cuando el usuario pide: descargar transcript, obtener captions, conseguir subtítulos, transcribir un video de YouTube.

## Workflow (en orden de prioridad)

1. **Verificar yt-dlp** — instalar si no está disponible (Homebrew, apt, o pip)
2. **Listar subtítulos disponibles** — `yt-dlp --list-subs <URL>` sin descargar nada aún
3. **Subtítulos manuales primero** — intentar subtítulos creados por humanos
4. **Subtítulos auto-generados** — fallback si no hay manuales
5. **Whisper** — solo como último recurso, con confirmación explícita del usuario (puede ser archivo grande)
6. **Post-procesamiento** — convertir VTT a texto plano limpio, eliminar duplicados
7. **Limpieza** — ofrecer eliminar archivos temporales

## Formatos de output

- `.vtt` — con timestamps
- `.txt` — texto plano legible (recomendado para análisis)

## Comandos clave

```bash
# Listar subtítulos disponibles
yt-dlp --list-subs "URL"

# Descargar subtítulos manuales en español
yt-dlp --write-sub --sub-lang es --skip-download "URL"

# Descargar subtítulos auto-generados
yt-dlp --write-auto-sub --sub-lang es --skip-download "URL"

# Convertir VTT a texto plano
python3 -c "
import re
with open('archivo.vtt') as f:
    content = f.read()
lines = re.sub(r'\d{2}:\d{2}.*\n', '', content)
lines = re.sub(r'WEBVTT\n\n', '', lines)
print(lines)
"
```

## Comportamiento esperado

- Mostrar opciones disponibles ANTES de descargar
- Pedir confirmación para archivos grandes
- Proveer estimación de tamaño y duración
- Pedir permiso antes de instalar herramientas adicionales
- Manejo completo de errores: videos privados, sin subtítulos, fallas de red
