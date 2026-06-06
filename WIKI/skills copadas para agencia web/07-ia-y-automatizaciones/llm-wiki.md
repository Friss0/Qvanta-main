# LLM Wiki Pattern (Memoria para LLMs)

**Fuente:** [karpathy/llm-wiki.md](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)

Este patrón describe cómo usar un Agente LLM para construir y mantener una base de conocimiento (wiki) en Markdown de forma automática y persistente.

## Arquitectura

1. **Raw sources:** Tu colección curada de documentos de origen (artículos, papers, notas de reuniones, exportaciones de Notion). Estos archivos son INMUTABLES. El agente los lee, pero no los modifica.
2. **The wiki:** Un directorio de archivos Markdown (resúmenes, páginas de entidades, conceptos, comparaciones). **El agente LLM es el dueño absoluto de esta capa**. Crea páginas, las actualiza cuando llegan nuevas fuentes, mantiene las referencias cruzadas y la consistencia.
3. **The schema:** Un archivo de configuración (ej. `AGENT_INSTRUCTIONS.md`) que le indica al LLM cómo está estructurada la wiki, cuáles son las convenciones y qué flujos de trabajo debe seguir al ingestar, consultar o mantener la información.

## Operaciones principales

- **Ingest (Ingesta):** Se agrega un archivo "crudo". El LLM lo lee, discute los puntos clave, escribe una página de resumen en la wiki, actualiza el índice (`index.md`), actualiza las páginas de entidades y conceptos relevantes, y agrega una entrada al log (`log.md`).
- **Query (Consulta):** Le haces preguntas al agente. El agente busca en las páginas de la wiki (no en los archivos crudos), las lee y sintetiza una respuesta. Las buenas respuestas pueden guardarse como nuevas páginas de la wiki.
- **Lint (Mantenimiento):** Periódicamente se le pide al agente revisar la salud de la wiki (buscar contradicciones, páginas huérfanas, información desactualizada, conceptos importantes sin página propia).

## Archivos clave

- `index.md`: Orientado al contenido. Un catálogo de todo en la wiki (cada página con un enlace y resumen de una línea). El LLM lo lee primero para orientarse.
- `log.md`: Orientado al tiempo. Registro cronológico (append-only) de qué sucedió y cuándo (ingestas, consultas, lints).
