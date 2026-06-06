---
name: ui-ux-pro-max
description: Comprehensive design intelligence system — activate for any UI structure, visual design decisions, interaction patterns, accessibility, color systems, or component creation
---

# UI/UX Pro Max Skill

**Source:** https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

## When to Use

Use for: UI structure, visual design decisions, interaction patterns, accessibility compliance, responsive behavior, color systems, typography, spacing, component creation, UI code reviews.

Skip for: pure backend logic, database design, or infrastructure work.

## Core Offering

- 50+ design styles (glassmorphism, minimalism, brutalism, etc.)
- 161 color palettes organized by product type
- 57 font pairings for visual hierarchy
- 161 product type patterns with reasoning rules
- 99 UX guidelines (accessibility through data visualization)
- 25 chart types for data visualization

## Priority-Based Rule System

1. **Accessibility (CRITICAL)** — 4.5:1 contrast, keyboard navigation, alt text, focus states
2. **Touch & Interaction (CRITICAL)** — 44×44px minimum targets, 8px+ spacing, loading feedback
3. **Performance (HIGH)** — Image optimization, lazy loading, layout shift prevention
4. **Style Selection (HIGH)** — Consistency, SVG icons (never emoji for UI), platform adaptation
5. **Layout & Responsive (HIGH)** — Mobile-first, no horizontal scroll, systematic breakpoints
6. **Typography & Color (MEDIUM)** — Line height, semantic tokens, dark mode pairing
7. **Animation (MEDIUM)** — 150–300ms timing, transform-only for performance, meaningful motion
8. **Forms & Feedback (MEDIUM)** — Visible labels, error placement, inline validation
9. **Navigation Patterns (HIGH)** — Bottom nav limits, deep linking, back behavior
10. **Charts & Data (LOW)** — Legend visibility, accessible colors, responsive layouts

## Workflow

**Step 1:** Analyze product type, audience, style keywords, technology stack

**Step 2:** Generate design system: `--design-system` with multi-dimensional keywords

**Step 2b:** Persist design rules: `--persist` for MASTER + page-specific overrides

**Step 3:** Domain-specific searches: `--domain <domain>`

**Step 4:** Stack-specific best practices: `--stack react-native|react|next|vue|svelte|swiftui|flutter|tailwind|shadcn|html`

## Common Oversights to Avoid

- Emoji instead of SVG icons for structural UI elements
- Inconsistent icon sizing and stroke widths
- Tap targets < 44×44pt
- Low contrast in dark mode (test independently)
- Layout shift during press-state animations
- Missing accessibility labels on interactive elements
- Inconsistent spacing rhythm (use 4/8dp system)
- Unrespected safe areas (notches, status bars, gesture regions)

## Pre-Delivery Checklist

- [ ] Contrast verified across light AND dark modes (≥4.5:1 primary text)
- [ ] All touch targets meet platform minimums
- [ ] Tested on small phone, large phone, tablet (portrait + landscape)
- [ ] Reduced-motion and dynamic text scaling supported
- [ ] Semantic color tokens replace hardcoded hex values
- [ ] Screen reader focus order matches visual order
