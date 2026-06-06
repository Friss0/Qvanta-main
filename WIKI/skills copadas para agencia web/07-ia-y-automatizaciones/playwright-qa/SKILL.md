---
name: playwright-qa
description: Sistema de testing automatizado con Playwright para proyectos HTML estáticos — activar cuando necesites verificar que un cambio no rompió nada, correr QA loops sobre un sitio de cliente, o agregar tests a un proyecto nuevo
---

# Playwright QA — Agencia Web

## Propósito

Playwright corre tests de browser automatizados contra los HTMLs de los clientes sin modificar esos archivos. Permite iterar en un loop de QA donde el agente modifica HTML → corre tests → lee resultados → corrige → repite.

## Cuándo usar

- Verificar que un cambio visual no rompió una interacción (carrito, modal, WhatsApp)
- Correr QA loops donde el agente modifica el HTML y verifica sin intervención humana
- Detectar regresiones antes de mostrarle algo al cliente
- Agregar cobertura de tests a un nuevo proyecto de cliente

## Instalación

```
C:\Users\facuc\Desktop\PROYECTOS\qa\
```

node_modules está en Desktop (no en Drive) para evitar corrupción por Google Drive sync. Los archivos de config y tests están también ahí, con copia en `Drive/qa/` como referencia. Si modificás un test, modificá el archivo en Desktop.

## Comandos

```bash
cd "C:\Users\facuc\Desktop\PROYECTOS\qa"

npm run test:patricia   # solo tienda Patricia
npm run test:hatch      # solo web de la agencia
npm test                # todos los proyectos
npm run test:headed     # ver el browser mientras corre (útil para debug visual)
npm run test:report     # abrir HTML report del último run
```

## Workflow de QA loop para agentes

```
1. Modificar el HTML del cliente (en Drive: PROYECTOS/<cliente>/index.html)
2. Correr desde Desktop: cd "C:\Users\facuc\Desktop\PROYECTOS\qa" && npm run test:<cliente>
3. Leer el output del terminal — cada línea indica si el test pasó o falló
4. Si hay fallos: revisar screenshot en C:\Users\facuc\Desktop\PROYECTOS\qa\test-results\
5. Corregir el HTML en Drive
6. Volver al paso 2 — repetir hasta 0 failures
```

## Estructura de tests

```
qa/tests/
├── patricia/tienda.spec.js    ← 26 tests: carrito, modal, WhatsApp, grilla, navbar, footer, mobile
└── hatch/website.spec.js      ← 3 smoke tests del sitio de la agencia
```

## Qué cubren los tests de Patricia

| Suite | Qué verifica |
|---|---|
| Estructura | Carga sin errores JS, título, ticker bar |
| Navbar | Logo VIVA, ícono carrito, clase nav-scrolled al scroll |
| Hero | 4 slides renderizados, CTA presente, cambio de título con flechas |
| Productos | 4 cards isNew, badge NUEVO en primer producto |
| Modal talles | Apertura, selección de talle (clase selected), confirmación cierra modal |
| Carrito | Sidebar cerrado al inicio, se abre al clickear, badge actualizado |
| WhatsApp | Botón presente, aria-label, número correcto, target _blank |
| Footer | Copyright 2025 VIVA, mención de Buenos Aires |
| Mobile (390px) | Hamburguesa visible, menú mobile se abre |

## Agregar tests para un nuevo cliente

1. Crear `qa/tests/<nombre-cliente>/<nombre>.spec.js`
2. Agregar un bloque `webServer` en `qa/playwright.config.js` apuntando al folder del HTML:

```js
{
  command: `npx serve "ruta/al/proyecto" -p 3003 -n`,
  port: 3003,
  reuseExistingServer: true,
  timeout: 15_000,
},
```

3. Usar `http://localhost:3003` como BASE en el spec

## Reglas

- **No modificar** los HTMLs de cliente para que los tests pasen — adaptar los selectores en el spec, nunca el HTML del cliente
- **Chromium únicamente** — cubre el 95% de los casos; agregar Firefox/WebKit solo si el cliente lo solicita explícitamente
- **`workers: 1`** en la config — evita conflictos de puertos en Windows
- **`retries: 1`** — un retry automático cubre flakiness de CDN; si algo falla dos veces seguidas es un bug real
- Los artefactos de fallo (screenshots, traces) quedan en `qa/test-results/` — leerlos antes de reportar un fallo

## Notas técnicas

- Los proyectos se sirven con `npx serve` en `http://localhost` para que Tailwind CDN y Google Fonts carguen correctamente (el protocolo `file://` tiene restricciones CORS)
- El cart sidebar de Patricia usa `transform` CSS (no `display:none`), por eso los tests verifican clase `.open`, NO `toBeHidden()`
- El size modal usa clase Tailwind `hidden`, por eso sí se puede usar `toHaveClass(/hidden/)` y su opuesto
- Los slides del hero se crean dinámicamente por JS; los tests usan `waitForFunction` antes de contar elementos
