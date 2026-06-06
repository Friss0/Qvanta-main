---
name: web-design-guidelines
description: Audita código UI contra los estándares de Web Interface Guidelines de Vercel — activar cuando el usuario pida "revisá mi UI", "auditá el diseño", "chequeá accesibilidad", o "revisá UX"
---

# Web Design Guidelines (Vercel)

**Source:** https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md

## Propósito

Revisa implementaciones de UI contra los estándares de [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines), reportando violaciones con referencias exactas de archivo y línea.

## Triggers de activación

- "Revisá mi UI"
- "Auditá el diseño"
- "Chequeá accesibilidad"
- "Revisá UX"
- "¿Cumple con buenas prácticas?"

## Flujo de trabajo

1. Obtener guidelines actualizadas desde el repositorio de Vercel
2. Pedir al usuario los archivos o patrones a revisar (si no los especificó)
3. Analizar el código contra cada guideline
4. Reportar violaciones en formato `archivo:línea — descripción`

## Formato de output

```
components/Button.tsx:34 — onClick en div sin role="button" ni keyboard handler
pages/login.tsx:12 — input sin label asociado (falta htmlFor o aria-label)
components/Modal.tsx:89 — falta focus trap cuando el modal está abierto
```

Alto ratio señal/ruido — solo violaciones reales, sin sugerencias genéricas.

## Guidelines principales que verifica

### Accesibilidad
- Labels ARIA en iconos interactivos
- HTML semántico (`button` no `div` clickeable)
- Soporte de teclado en todos los flujos
- `aria-live` para actualizaciones asíncronas

### Focus States
- Indicadores de focus visibles (`focus-visible:ring-*`)
- Nunca `outline-none` sin alternativa visible

### Formularios
- Tipos de input correctos (`type="email"`, `type="tel"`, etc.)
- Atributos `autocomplete` presentes
- Manejo de errores inline
- No bloquear paste en campos de contraseña

### Animaciones
- Respetar `prefers-reduced-motion`
- Usar `transform`/`opacity` (no `width`, `height`, `top`, `left`)
- Evitar `transition: all`

### Tipografía
- Comillas tipográficas (`"` `"` no `"`)
- Ellipsis correcto (`…` no `...`)
- `text-wrap: balance` en headings

### Imágenes
- Dimensiones explícitas para prevenir layout shift
- `loading="lazy"` para imágenes below-the-fold
- Alt text descriptivo

### Performance
- Virtualización para listas de 50+ items
- Estado URL-driven para filtros/tabs
- No `user-scalable=no` en meta viewport

### Dark Mode
- `color-scheme: dark` en el elemento root
- `theme-color` meta tag
- Testear contraste independiente de light mode

### Internacionalización
- Usar `Intl.*` APIs para fechas y números
- No formatos hardcodeados (`01/02/03`)
- `translate="no"` en nombres de marca

## Anti-patrones que siempre flaggear

- `onClick` en `div` sin `role` ni keyboard handler
- Inputs sin label asociado
- Animaciones sin `prefers-reduced-motion`
- Fechas/números formateados manualmente
- `outline-none` sin `focus-visible` alternativo

## Instalación

```bash
# El SKILL.md fetcha dinámicamente las guidelines actualizadas de Vercel
git clone https://github.com/vercel-labs/agent-skills.git
cp -r agent-skills/skills/web-design-guidelines .claude/skills/
```
