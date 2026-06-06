# Context — Última Sesión

> Actualizar este archivo AL FINAL de cada sesión. El agente lo lee PRIMERO en cada nueva conversación.

---

**Fecha:** 2026-04-26
**Foco:** Instalación de Playwright QA — sistema de testing automatizado para proyectos de la agencia.

## Hilos abiertos
- [ ] Definir nombre de la agencia — **"Hatch" adoptado provisionalmente** (en revisión)
- [~] Hacer web propia de la agencia — **EN CURSO** — v1 armada, falta fondo del hero y contenido real
- [~] Tienda Patricia Insfran — **EN CURSO** — frontend v1 listo, pendiente revisión con cliente
- [x] Instalar Playwright QA — **HECHO** — 31 tests pasando, instalado en Desktop/PROYECTOS/qa/
- [ ] Crear y publicar Instagram (hacerlo en equipo)
- [ ] Definir estrategia de contenido (IG, TikTok, META)
- [ ] Armar cada integrante una página de ejemplo para demostrar capacidades
- [ ] Armar plantilla de precios formal (ver [[Modelo de Negocio]])
- [ ] Definir estrategia de marketing y captación
- [ ] Formalizar SOPs de onboarding y entrega de proyectos
- [ ] Confirmar inicio formal con Patricia — budget máx. $1.000 USD impl.

---

## Estado: Web propia Hatch (hilo activo)

**Archivo:** `NUESTRA PAGINA WEB/index.html`
**Stack:** HTML puro + CSS custom + JS vanilla — abre directo en browser, sin build
**Paleta:** `#0A0A0A` bg / `#FAFAFA` texto / `#C4FF3D` accent
**Tipografía:** Inter (Google Fonts CDN)

**Lo que está hecho (v1 — sesión 6):**
- **Navbar:** logo `Hatch.` con punto amarillo, pill nav central (links en hover → amarillo igual que el botón "Hablemos!"), CTA "Hablemos!" en borde
- **Hero:** texto limpio sin recuadros (SEO tag, headline, subtexto libre sobre fondo), bento grid superpuesto a la derecha con 4 cards de métricas
- **Servicios:** sticky left (título + descripción), right con 4 cards apiladas por CSS sticky — cada card sube sobre la anterior al scrollear (`top: 148px`, gap de `14px`)
- **Proceso:** sección `300vh` con contenido sticky `100vh` — 6 pasos se desbloquean progresivamente por scroll (usuario no puede salir hasta verlos todos)
- **Social proof:** carousel logos → (Microsoft, Shopify, Calendly, Stripe, Notion, Figma, HubSpot, Google, Slack, WhatsApp, Zapier, Meta) + carousel testimonios ←. Ambos arrastrables con mouse/touch, velocidad `0.28px/frame`
- **Proyectos:** grilla 3 cards (placeholders por ahora)
- **FAQs:** sticky left + accordion derecha
- **Contacto:** 2 columnas — texto convencedor + formulario
- **Footer:** bar `Hatch. © copyright links` + debajo marquee arrastrable "DISEÑO QUE CONVIERTE ✦ CÓDIGO QUE VENDE ✦ DIGITAL QUE SE NOTA ✦"
- **Skills usadas:** frontend-design, ui-ux-pro-max

**Agregado al sistema esta sesión:**
- Playwright instalado en `C:\Users\facuc\Desktop\PROYECTOS\qa\` (fuera de Drive — Drive corrompe node_modules)
- 28 tests para Patricia tienda (carousel, modal talles, carrito, WhatsApp, mobile, etc.)
- 3 smoke tests para sitio Hatch
- Skill `playwright-qa` creada en `WIKI/skills copadas para agencia web/07-ia-y-automatizaciones/playwright-qa/SKILL.md`
- CLAUDE.md actualizado con sección QA y comandos
- node_modules en Desktop, config y tests sincronizados en Drive `qa/` como backup

**Pendiente web Hatch (próxima sesión):**
1. Agregar fondo/imagen copada al hero
2. Reemplazar proyectos placeholder con proyectos reales (fotos, links)
3. Reemplazar logos placeholder de clientes con logos reales
4. Reemplazar testimonios placeholder con testimonios reales
5. Completar links reales (WhatsApp, Instagram, email)
6. Decidir si se agrega sección de precios o se mantiene solo el form de contacto
7. Deploy (Netlify drag & drop recomendado)

---

## Estado: Tienda Patricia

**Archivo:** `PROYECTOS/patricia-tienda-deportiva/index.html`
**Stack:** HTML + Tailwind CDN + JS vanilla
**Nombre tienda:** VIVA. | **Paleta:** Terracotta (#B5452D) + crema (#F7F3EE) + charcoal (#1A1A1A)

**Pendiente:**
1. Mostrarle el boceto al cliente para aprobación
2. Reemplazar imágenes y productos placeholder por contenido real de Patricia
3. Decidir hosting/deploy

---

## Decisiones tomadas (históricas)
- Patrón LLM-WIKI adoptado como sistema de memoria persistente.
- Patricia: budget máx. $1.000 USD impl., retainer por definir.
- Stack web propio: HTML + CSS + JS vanilla (sin build tools).
- Nombre agencia: Hatch (provisional).
- One-liner: "Tu negocio ya es bueno. Que se note en internet."

## Para la próxima sesión
1. Preguntar si Patricia vio el boceto y si tiene feedback.
2. Continuar web Hatch: fondo del hero + contenido real.
3. Preguntar por Instagram y los demás hilos abiertos.
4. Para correr tests: `cd "C:\Users\facuc\Desktop\PROYECTOS\qa" && npm run test:patricia`
