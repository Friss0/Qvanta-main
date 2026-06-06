# Registro de Actividad (LLM Wiki)

## [2026-04-26] NEW-TOOL | Playwright QA instalado — 31 tests verdes, loop de QA operativo
Instalado en `C:\Users\facuc\Desktop\PROYECTOS\qa\` (fuera de Drive). 28 tests Patricia + 3 smoke Hatch. Skill playwright-qa creada. CLAUDE.md actualizado. node_modules en Desktop por incompatibilidad con Google Drive sync.

## [2026-04-25] NEW-PROJECT | Web propia Hatch v1 — sitio completo desde wireframe Figma
HTML+CSS+JS vanilla. Secciones: navbar, hero (bento grid), servicios (sticky stacking cards), proceso (scroll-through 300vh), social proof (carouseles arrastrables), proyectos, FAQs, contacto, footer marquee. Skill grill-me instalada. CLAUDE.md actualizado con auto-skills en tareas de código.

## [2026-04-24] UPDATE | Stack web de la agencia redefinido a boceto simple
El usuario indicó que el stack (Astro 6 + Tailwind v4 + TS) para la web de la agencia (Hatch) no es definitivo y que está en revisión. El objetivo actual pasa a ser armar un boceto frontal hiper-simple para validar la interfaz. Se eliminó de los pendientes la instalación de dependencias complejas (@astrojs/react, sitemap, etc).

## [2026-04-24] UPDATE | Tienda Patricia v2 — rediseño hero, navbar y mejoras visuales
Hero mosaico → carousel fullscreen 4 slides (prev/next, dash, autoplay). Navbar transparente sobre hero con scroll-to-white. Gradiente top en hero para legibilidad del nav. Mosaico categorías movido post "Nuevos Ingresos" con alturas explícitas (fix interposición). Secciones eliminadas: Más Vendidos, Guía de Talles. Promo banner rediseñado. Botón WhatsApp flotante agregado. Imágenes placeholder corregidas. Boceto v2 listo para mostrar a Patricia.

## [2026-04-24] NEW-PROJECT | Tienda Patricia v1 — VIVA. frontend completo
Creado PROYECTOS/patricia-tienda-deportiva/index.html. HTML+Tailwind CDN+JS vanilla. Carrito funcional con envío por WhatsApp (wa.me/5491135242557). 8 productos placeholder. Secciones: ticker, navbar, hero mosaico, trust bar, nuevos ingresos, promo, más vendidos, guía talles, nosotros, footer. Pendiente: aprobación cliente, productos reales, deploy.

## [2026-04-24] UPDATE | Wiki actualizado — Patricia $1.000, nombre Hatch, stack web redefinido
Patricia Insfran: budget ajustado a máx. $1.000 USD impl. (retainer TBD). Nombre agencia: Hatch (provisional). Stack web propio cambiado de Astro 6+React+TS a HTML+Tailwind CDN. Archivos actualizados: Patricia Insfran.md, Agencia.md, Marca e Identidad.md, SALES/Hub.md, context.md.

## [2026-04-23] NEW-PROJECT | Construcción del sitio web de la agencia — Astro 6 + Tailwind v4
Proyecto creado en `g:\Mi unidad\1 - Facu's Hub\PRUEBA PAGINA WEB\`. Stack: Astro 6, Tailwind v4 (@tailwindcss/vite), TypeScript strict, Geist Variable + JetBrains Mono, sistema de tokens semánticos CSS. 30+ archivos creados: layout base, 4 componentes UI, 6 secciones del home, 9 páginas, content collections con 3 casos placeholder. Pendiente: instalar @astrojs/react + sitemap, obtener fuentes, test con pnpm dev.

## [2026-04-23] ingest | Inicialización de LLM Wiki y Notion
Se inicializó la estructura LLM Wiki y se ingestó el contenido inicial proveniente de capturas y exportaciones de Notion de la Agencia Hub (incluyendo prioridades, onboarding, nichos, equipo y producto).

## [2026-04-23] ingest | Ingesta masiva de plan de negocio y marca
Se procesó información de estrategia de oferta, pricing (10/70/20), one-liners, lista de nombres potenciales, inspiración web, análisis de competencia, y base de datos de clientes (Patricia). Se actualizaron los índices y archivos correspondientes.

## [2026-04-23] lint | Migración completa al patrón LLM-WIKI (Karpathy) — arquitectura de 3 capas
CLAUDE.md reescrito como punto de entrada minimalista con orden de lectura estricto. Creados: SYSTEM/SCHEMA.md (constitución con operaciones INGEST/NEW-CLIENT/NEW-PROJECT/CLOSE-PROJECT/QUERY/SESSION-CLOSE/LINT), SYSTEM/context.md, SYSTEM/sessions.md, WIKI/Agencia.md (hub central), subcarpetas WIKI/CLIENTES|PROYECTOS|FINANZAS|PROCESOS|SALES con Hub.md en cada una, templates de cliente y proyecto. Archivos movidos a subcarpetas: Modelo de Negocio→FINANZAS, Ruta del Cliente+Paso a Paso+Operaciones del Equipo→PROCESOS. Eliminados: Contexto Actual.md (reemplazado por SYSTEM/context.md), Clientes y Proyectos.md (reemplazado por WIKI/CLIENTES/Patricia Insfran.md). index.md actualizado con nueva arquitectura completa.

## [2026-04-23] lint | Purga y reestructuración completa de la wiki (LLM-WIKI pattern)
Se consolidaron 14 archivos en 7. Eliminados: La Oferta, Finanzas, Identidad y Mensaje, Nombres Posibles, Inspiracion Web, Nichos Posibles, Competencia, Ruta para clientes - Onboarding, Ruta para clientes - Creacion de Producto, Prioridades de la Semana, Ritmo de Equipo, Marketing y Ventas. Creados: Modelo de Negocio, Marca e Identidad, Mercado y Posicionamiento, Ruta del Cliente, Operaciones del Equipo, Contexto Actual. Se actualizaron SYSTEM/index.md y CLAUDE.md para incorporar el flujo de revisión de Contexto Actual al inicio de cada sesión.
