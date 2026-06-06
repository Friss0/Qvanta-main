# Historial de Sesiones

Registro cronológico de sesiones de trabajo. Leer para entender la evolución de la agencia.
Append-only: nunca borrar entradas pasadas.

---

## [2026-04-26] Playwright QA — instalación y setup (sesión 7)
**Foco:** Instalar Playwright para habilitar QA loops automatizados sobre proyectos HTML estáticos de la agencia.

**Lo que se hizo:**
- Instalado Playwright en `C:\Users\facuc\Desktop\PROYECTOS\qa\` (Google Drive corrompía node_modules durante npm install con errores TAR_ENTRY_ERROR — solución: instalar fuera de Drive)
- Chromium instalado en `%APPDATA%\Local\ms-playwright\`
- `playwright.config.js` configurado con `webServer` que sirve los HTMLs de Drive vía `npx serve` en HTTP local (puerto 3001 Patricia, 3002 Hatch)
- 28 tests para tienda Patricia: estructura, navbar, hero carousel, grilla productos, modal talles, carrito sidebar, WhatsApp, footer, responsivo mobile
- 3 smoke tests para sitio Hatch
- Todos los tests: **31/31 pasando**
- Skill `playwright-qa` creada en `WIKI/skills copadas para agencia web/07-ia-y-automatizaciones/playwright-qa/SKILL.md`
- CLAUDE.md actualizado con sección QA Automatizado

**Decisiones:**
- node_modules permanece en Desktop, NO en Drive (Google Drive corrompe JSONs durante extracción)
- Solo Chromium instalado (Firefox/WebKit se agregan si el cliente lo pide)
- `retries: 1` y `workers: 1` para estabilidad en Windows con Drive

**Estado al cerrar:** Sistema de QA operativo. 31/31 tests verdes. Loop agente-QA funcional.

---

## [2026-04-25] Web propia Hatch v1 — construcción desde wireframe (sesión 6)
**Foco:** Armar el sitio web de la agencia desde cero, siguiendo wireframe de Figma compartido por Facu.

**Lo que se hizo:**
- Skill `grill-me` instalada desde GitHub (mattpocock/skills) en `~/.claude/commands/`
- CLAUDE.md actualizado: skills se aplican automáticamente en tareas de código
- Hero reconstruido: texto limpio sin recuadros, bento grid superpuesto con métricas
- Navbar: logo `Hatch.` con punto amarillo, pill nav con hover → amarillo, CTA "Hablemos!"
- Servicios: sticky left + cards apiladas por CSS sticky (stacking effect, `top: 148px`, gap 14px)
- Proceso: sección `300vh` con contenido sticky — 6 pasos se desbloquean por progreso de scroll
- Social proof: 2 carouseles arrastrables (logos → / testimonios ←), velocidad 0.28px/frame
- Logos de integraciones reales: Microsoft, Shopify, Calendly, Stripe, Notion, Figma, HubSpot, Google, Slack, WhatsApp, Zapier, Meta
- Footer: bar copyright encima + marquee arrastrable debajo ("DISEÑO QUE CONVIERTE ✦ CÓDIGO QUE VENDE ✦ DIGITAL QUE SE NOTA")

**Decisiones:**
- Stack definitivo: HTML + CSS custom + JS vanilla (sin build tools)
- Footer marquee draggable via JS (mismo sistema que carouseles)
- Frase del marquee footer: "DISEÑO QUE CONVIERTE ✦ CÓDIGO QUE VENDE ✦ DIGITAL QUE SE NOTA"

**Estado al cerrar:** v1 funcional y refinada. Pendiente fondo hero, contenido real (proyectos, logos, testimonios, links), deploy.

---

## [2026-04-24] Tienda Patricia v2 — rediseño hero + navbar (sesión 5)
**Foco:** Rediseño visual del frontend de la tienda deportiva de Patricia.

**Lo que se hizo:**
- Hero mosaico reemplazado por **carousel fullscreen** (4 slides, flechas prev/next, dash indicators, autoplay 5s).
- Navbar rediseñado: transparente sobre hero, blanco al scrollear, gradiente superior en hero para legibilidad. Links actualizados: INICIO / PRODUCTOS / SHOP THE LOOK / CONTACTO. Íconos: lupa, cuenta, carrito (sin botón WhatsApp en nav).
- Mosaico de categorías movido debajo de "Nuevos Ingresos". Alturas explícitas para evitar interposición entre secciones.
- Imágenes rotas y duplicadas corregidas (Pantalones + Conjuntos).
- Secciones eliminadas: "Más Vendidos" y "Guía de Talles" (pedido del cliente).
- Promo banner rediseñado en grid 2 col con imagen grande y badge de descuento.
- Botón WhatsApp flotante agregado (bottom-right, verde, pulse animation).
- Trust bar ajustada sin margin top extra.

**Decisiones:**
- Diseño aprobado visualmente por el usuario (Facu) — falta aprobación de Patricia.
- Imágenes siguen siendo placeholder Unsplash hasta que Patricia entregue las fotos reales.

**Estado al cerrar:** Boceto visual v2 listo. Pendiente mostrarle a Patricia para aprobación y carga de contenido real.

---

## [2026-04-24] Tienda Patricia v1 + cierre de wiki (sesión 4)
**Foco:** Frontend completo de la tienda deportiva femenina de Patricia.

**Lo que se hizo:**
- Creado `PROYECTOS/patricia-tienda-deportiva/index.html` — tienda online completa.
- Stack: HTML + Tailwind CDN + JS vanilla, cero build tools, abre directo en browser.
- Nombre tienda: VIVA. | Paleta: terracotta/rust + crema + charcoal.
- Funcionalidades: carrito con selector de talle, sidebar, qty controls, botón WhatsApp que genera mensaje formateado con el pedido completo.
- Secciones: ticker, navbar sticky + mobile, hero mosaico, trust bar, productos (JS), promo banner, guía de talles, nosotros, footer.
- Productos: 8 items placeholder en array JS, fáciles de reemplazar.
- Wiki actualizado: PROYECTOS/Hub.md con el proyecto activo.
- context.md cerrado con todos los pendientes documentados.

**Decisiones:**
- WhatsApp: wa.me/5491135242557 (número de Patricia).
- Deploy recomendado: Netlify drag & drop.
- Segunda tienda (urbana): pendiente para próxima iteración.

**Estado al cerrar:** Frontend v1 listo para mostrar al cliente. Pendiente aprobación y carga de productos reales.

---

## [2026-04-24] Actualización wiki + cambio de stack web (sesión 3)
**Foco:** Actualizar datos de Patricia, adoptar nombre Hatch, redefinir stack del sitio web propio.

**Lo que se hizo:**
- Actualizado presupuesto de Patricia: de $1.200+$200/mes → máx. $1.000 USD impl., retainer por definir.
- Adoptado nombre provisional **Hatch** (en revisión) en Marca e Identidad, Agencia.md, SALES, context.md.
- Descartado el proyecto web anterior (Astro 6 + React + TS — carpeta ya no existía).
- Nuevo stack decidido: **HTML + Tailwind CDN + CSS + JS vanilla**, ubicación: `sitio web/` dentro de esta carpeta.
- Wiki actualizada en 5 archivos: Patricia Insfran, Agencia, Marca e Identidad, SALES Hub, context.

**Decisiones:**
- Budget Patricia: máx. $1.000 USD implementación. Retainer a renegociar.
- Nombre agencia: Hatch (provisional — puede cambiar).
- Stack web: minimalista, sin build tools, deploy Netlify drag & drop.

**Estado al cerrar:** Wiki al día. Web pendiente de construir (esperando instrucción del usuario).

---

## [2026-04-23] Construcción del sitio web de la agencia (sesión 2)
**Foco:** Implementación del sitio web institucional — Astro 6 + Tailwind v4 + TypeScript.

**Lo que se hizo:**
- Plan detallado aprobado: stack Astro 6, Tailwind v4, Geist Variable, tokens semánticos, anatomía de sección unificada.
- Skills aplicadas: Frontend Design, UI/UX Pro Max, Web Interface Guidelines (Vercel).
- Creada la estructura completa del proyecto en `g:\Mi unidad\1 - Facu's Hub\PRUEBA PAGINA WEB\`.
- Todos los componentes y páginas escritos (30+ archivos): layout, UI, secciones del home, páginas internas (/servicios, /casos, /nosotros, /contacto).
- Sistema de design tokens semánticos en CSS (sin hex hardcodeado en componentes).
- Sesión cerrada anticipadamente por límite de contexto.

**Decisiones:**
- Paleta: Oscuro serio (#0A0A0A / #FAFAFA / #C4FF3D).
- Tipografía: Geist Variable (display+body) + JetBrains Mono (acento).
- Nombre de agencia: [AGENCIA] como placeholder.
- Casos: 3 placeholders (Patricia no publicable aún).

**Estado al cerrar:** Proyecto ~80% completo en archivos. Faltan: instalar React + sitemap, obtener fuentes, correr dev server, README.

---

## [2026-04-23] Inicialización y migración LLM-WIKI
**Foco:** Primera ingesta del workspace + migración al patrón LLM-WIKI completo.

**Lo que se hizo:**
- Primera ingesta de exports de Notion y capturas de la agencia.
- Wiki inicial creada con 14 archivos planos.
- Purga y consolidación: 14 archivos → 7 archivos sin duplicados ni placeholders.
- Segunda reestructuración: migración a subcarpetas por entidad (CLIENTES, PROYECTOS, FINANZAS, PROCESOS, SALES).
- Creados: SCHEMA.md, context.md, sessions.md, Agencia.md, templates de cliente y proyecto.
- CLAUDE.md reescrito con orden de lectura estricto y referencia a SCHEMA.

**Decisiones:**
- Adoptar patrón LLM-WIKI como sistema de memoria persistente entre sesiones.
- Nombre de agencia: pendiente de decisión (23 candidatos en [[Marca e Identidad]]).
- Primer cliente potencial: Patricia Insfran (~$1.400 USD en pipeline).

**Estado al cerrar:** Wiki limpia y operativa. Estructura RAG lista para uso. Pendientes documentados en context.md.
