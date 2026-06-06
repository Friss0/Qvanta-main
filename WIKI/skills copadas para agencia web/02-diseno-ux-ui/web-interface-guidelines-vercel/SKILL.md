---
name: web-interface-guidelines
description: Estándares completos de Vercel para interfaces web de calidad — referencia para decisiones de diseño e implementación en cualquier proyecto web
---

# Web Interface Guidelines (Vercel Labs)

**Source:** https://github.com/vercel-labs/web-interface-guidelines

"A living, non-exhaustive list of decisions that make successful interfaces."

## Diferencia con web-design-guidelines

- **web-design-guidelines** — skill que audita tu código existente
- **web-interface-guidelines** — esta guía de referencia, para consultar *mientras construís*

## Interacciones

- Todos los flujos son operables con teclado (WAI-ARIA Authoring Patterns)
- Foco manejado correctamente en modales, drawers, y menús
- Mobile-first: tap targets mínimo 44×44px

## Animaciones

- CSS sobre JavaScript siempre que sea posible
- Respetar `prefers-reduced-motion` sin excepción
- Las animaciones clarifican causa-efecto, no decoran
- Usar solo `transform` y `opacity` para performance
- Nunca `transition: all`

## Layout

- Alineación óptica, no solo matemática
- Verificar en múltiples devices físicos (no solo DevTools)
- Preferir flexbox y grid nativo sobre medición con JavaScript
- Estado de filtros/tabs en URL (linkeable, navegable con back)

## Contenido & Formularios

- HTML semántico en todo (`button`, `nav`, `main`, `article`, etc.)
- Labels visibles en todos los inputs (no solo placeholder)
- `autocomplete` en campos de formularios
- Manejo de errores inline, junto al campo que lo causó
- No bloquear paste en ningún campo

## Performance

- Budget de red: definir límites antes de que alguien los rompa
- Lazy-loading para imágenes below-the-fold
- Virtualización para listas de 50+ elementos
- Web Workers para cómputo pesado (no bloquear el main thread)
- `loading="lazy"` en imágenes, explicit width/height para prevenir CLS

## Diseño visual

- Sombras: usar con propósito (elevación), no decoración
- Bordes: consistencia en radio y grosor
- Contraste mínimo 4.5:1 para texto (WCAG AA)
- Tokens de color semánticos, no hex hardcodeados
- Dark mode con `color-scheme: dark` en root

## Tipografía

- Comillas tipográficas curvas: `"texto"` no `"texto"`
- Ellipsis: `…` (U+2026), no tres puntos `...`
- Non-breaking spaces donde sea apropiado
- `text-wrap: balance` en headings para evitar orphans
- Truncar/clampear texto largo predeciblemente

## Copywriting (voz Vercel)

- Voz activa siempre
- Claridad sobre cleverness
- Lenguaje orientado a acción
- Mensajes de error que explican qué hacer, no solo qué falló

## Internacionalización

```js
// Correcto
new Intl.DateTimeFormat('es-AR').format(date)
new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(1500)

// Incorrecto
`${day}/${month}/${year}`
`$${price}`
```

- `translate="no"` en nombres de marca y código
- No hardcodear formatos de fecha, número, o moneda

## Patrones que SIEMPRE revisar antes de entregar

```
☐ onClick en divs → cambiar a button con role correcto
☐ Inputs sin label → agregar htmlFor o aria-label
☐ Animaciones sin prefers-reduced-motion → agregar media query
☐ outline-none sin focus-visible → agregar ring alternativo
☐ Fechas formateadas manualmente → usar Intl.DateTimeFormat
☐ user-scalable=no en viewport → remover
☐ Imágenes sin width/height → agregar para prevenir CLS
```

## Aplicación para tu agencia

Cuando entregás un sitio web a un cliente, estas guidelines son el estándar mínimo de calidad. Te diferencian de una agencia que solo se fija en que "se vea bien".
