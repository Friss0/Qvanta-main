---
name: web-artifacts-builder
description: Construye artefactos HTML sofisticados con React, Tailwind CSS y shadcn/ui — activar cuando necesitás crear un artefacto HTML complejo y autocontenido para Claude.ai o para entregar como demo
---

# Web Artifacts Builder

**Source:** https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder

## Propósito

Toolkit oficial de Anthropic para construir artefactos HTML elaborados usando el stack moderno de frontend. El output es un único archivo `bundle.html` autocontenido con todo inlineado.

## Stack tecnológico

- React 18 + TypeScript
- Tailwind CSS 3.4.1
- shadcn/ui (40+ componentes pre-instalados)
- Vite (dev) + Parcel (bundling)
- Path aliases para imports limpios

## Workflow de 5 fases

### 1. Init
```bash
bash scripts/init-artifact.sh nombre-del-proyecto
```
Configura automáticamente:
- React 18 + TypeScript via Vite
- Tailwind CSS con theming de shadcn/ui
- Path aliases (`@/components`, `@/lib`, etc.)
- 40+ componentes shadcn/ui pre-instalados
- Parcel con resolución de aliases

### 2. Develop
Modificar los archivos generados. Estructura típica:
```
src/
├── App.tsx          # Componente raíz
├── components/      # Componentes de UI
├── lib/             # Utilidades y helpers
└── main.tsx         # Entry point
```

### 3. Bundle
```bash
bash scripts/bundle-artifact.sh
```
Produce `bundle.html` — un único archivo con todo el JS, CSS, y dependencias inlineadas.

### 4. Deploy
Compartir el `bundle.html` directamente como artefacto en Claude.ai o como entregable.

### 5. Test (opcional)
Validar el artefacto después de presentarlo.

## Filosofía de diseño

**Evitar "AI slop":**
- No layouts centered excesivos
- No gradientes purple genéricos
- No rounded corners uniformes en todo
- No Inter como única fuente

Cada artefacto debe tener una dirección estética deliberada.

## Casos de uso para tu negocio

- **Demos para clientes**: Mockup interactivo de cómo se verá su sitio antes de construirlo
- **Propuestas visuales**: Presentar opciones de diseño con componentes reales funcionando
- **Prototipos rápidos**: Validar una idea con el cliente sin construir el backend
- **Dashboards de reporte**: Mostrar analytics de campañas de paid media en formato visual

## shadcn/ui componentes disponibles

Accordion, Alert, AlertDialog, Avatar, Badge, Button, Calendar, Card, Checkbox, Collapsible, Command, ContextMenu, Dialog, DropdownMenu, Form, HoverCard, Input, Label, Menubar, NavigationMenu, Popover, Progress, RadioGroup, ScrollArea, Select, Separator, Sheet, Skeleton, Slider, Switch, Table, Tabs, Textarea, Toast, Toggle, Tooltip, y más.

## Instalación

```bash
# Está en el repo oficial de Anthropic
git clone https://github.com/anthropics/skills.git
cp -r skills/skills/web-artifacts-builder .claude/skills/
```
