const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:3001';

// ─── CARGA & ESTRUCTURA ───────────────────────────────────────────
test.describe('Estructura de página', () => {
  test('carga sin errores de JS', async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.goto(BASE);
    await page.waitForLoadState('networkidle');
    expect(errors).toHaveLength(0);
  });

  test('title es correcto', async ({ page }) => {
    await page.goto(BASE);
    await expect(page).toHaveTitle(/VIVA/i);
  });

  test('ticker bar está visible y tiene texto', async ({ page }) => {
    await page.goto(BASE);
    const ticker = page.locator('.ticker-track');
    await expect(ticker).toBeVisible();
    await expect(ticker).toContainText('ENVÍOS A TODO EL PAÍS');
  });
});

// ─── NAVBAR ──────────────────────────────────────────────────────
test.describe('Navbar', () => {
  test('logo VIVA visible', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('#navbar')).toContainText('VIVA');
  });

  test('ícono de carrito presente', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('[aria-label="Carrito"]')).toBeVisible();
  });

  test('navbar agrega nav-scrolled al scrollear', async ({ page }) => {
    await page.goto(BASE);
    const navbar = page.locator('#navbar');
    await expect(navbar).not.toHaveClass(/nav-scrolled/);
    await page.evaluate(() => window.scrollTo(0, 200));
    await expect(navbar).toHaveClass(/nav-scrolled/);
  });
});

// ─── HERO CAROUSEL ───────────────────────────────────────────────
test.describe('Hero carousel', () => {
  test('renderiza 4 slides', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#hero-slides > *').length === 4);
    const slides = page.locator('#hero-slides > *');
    await expect(slides).toHaveCount(4);
  });

  test('CTA "VER COLECCIÓN" enlaza a #novedades', async ({ page }) => {
    await page.goto(BASE);
    const cta = page.locator('a[href="#novedades"]').filter({ hasText: 'VER COLECCIÓN' });
    await expect(cta).toBeVisible();
  });

  test('flecha siguiente cambia el título del hero', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.getElementById('hero-title').textContent.trim().length > 0);
    const title = page.locator('#hero-title');
    const initialText = await title.textContent();
    await page.locator('[onclick="heroSlide(1)"]').click();
    await page.waitForTimeout(800);
    const newText = await title.textContent();
    expect(newText).not.toBe(initialText);
  });
});

// ─── PRODUCT GRID ─────────────────────────────────────────────────
test.describe('Grilla de productos', () => {
  test('sección #novedades existe', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('#novedades')).toBeVisible();
  });

  test('renderiza exactamente 4 productos nuevos', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length === 4);
    const cards = page.locator('#new-arrivals-grid .product-card');
    await expect(cards).toHaveCount(4);
  });

  test('primer producto tiene badge NUEVO', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length > 0);
    const firstCard = page.locator('#new-arrivals-grid .product-card').first();
    await expect(firstCard.locator('span').filter({ hasText: 'NUEVO' }).first()).toBeVisible();
  });
});

// ─── SIZE MODAL ───────────────────────────────────────────────────
test.describe('Modal selector de talle', () => {
  test('modal está oculto al cargar', async ({ page }) => {
    await page.goto(BASE);
    const modal = page.locator('#size-modal');
    await expect(modal).toHaveClass(/hidden/);
  });

  test('click en AGREGAR abre el modal', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length > 0);
    const firstCard = page.locator('#new-arrivals-grid .product-card').first();
    await firstCard.hover();
    await firstCard.locator('button.add-btn').click();
    await expect(page.locator('#size-modal')).not.toHaveClass(/hidden/);
  });

  test('modal muestra nombre del producto', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length > 0);
    const firstCard = page.locator('#new-arrivals-grid .product-card').first();
    await firstCard.hover();
    await firstCard.locator('button.add-btn').click();
    await expect(page.locator('#modal-product-name')).not.toBeEmpty();
  });

  test('seleccionar un talle lo marca como selected', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length > 0);
    const firstCard = page.locator('#new-arrivals-grid .product-card').first();
    await firstCard.hover();
    await firstCard.locator('button.add-btn').click();
    const sizeBtn = page.locator('#modal-sizes button').first();
    await sizeBtn.click();
    await expect(sizeBtn).toHaveClass(/selected/);
  });

  test('confirmar talle cierra el modal', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length > 0);
    const firstCard = page.locator('#new-arrivals-grid .product-card').first();
    await firstCard.hover();
    await firstCard.locator('button.add-btn').click();
    await page.locator('#modal-sizes button').first().click();
    await page.locator('#modal-confirm-btn').click();
    await expect(page.locator('#size-modal')).toHaveClass(/hidden/);
  });
});

// ─── CARRITO ──────────────────────────────────────────────────────
test.describe('Carrito sidebar', () => {
  test('carrito cerrado al cargar', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('#cart-sidebar')).not.toHaveClass(/open/);
  });

  test('click en ícono abre el cart sidebar', async ({ page }) => {
    await page.goto(BASE);
    await page.locator('[aria-label="Carrito"]').click();
    await expect(page.locator('#cart-sidebar')).toHaveClass(/open/);
  });

  test('agregar un producto actualiza el badge', async ({ page }) => {
    await page.goto(BASE);
    await page.waitForFunction(() => document.querySelectorAll('#new-arrivals-grid .product-card').length > 0);
    const firstCard = page.locator('#new-arrivals-grid .product-card').first();
    await firstCard.hover();
    await firstCard.locator('button.add-btn').click();
    await page.locator('#modal-sizes button').first().click();
    await page.locator('#modal-confirm-btn').click();
    const badge = page.locator('#cart-badge');
    await expect(badge).not.toHaveClass(/hidden/);
    await expect(badge).toHaveText('1');
  });
});

// ─── WHATSAPP ─────────────────────────────────────────────────────
test.describe('Botón WhatsApp', () => {
  test('botón flotante está presente', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('.wa-btn')).toBeVisible();
  });

  test('aria-label correcto', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('.wa-btn')).toHaveAttribute('aria-label', 'Contactar por WhatsApp');
  });

  test('enlaza al número correcto', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('.wa-btn')).toHaveAttribute('href', /wa\.me\/5491135242557/);
  });

  test('abre en nueva pestaña', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('.wa-btn')).toHaveAttribute('target', '_blank');
  });
});

// ─── FOOTER ───────────────────────────────────────────────────────
test.describe('Footer', () => {
  test('contiene copyright 2025 VIVA', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('footer')).toContainText('2025 VIVA');
  });

  test('menciona Buenos Aires', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('footer')).toContainText('Buenos Aires');
  });
});

// ─── RESPONSIVO MOBILE ────────────────────────────────────────────
test.describe('Responsivo mobile', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('ícono hamburguesa visible en mobile', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('[aria-label="Menú"]')).toBeVisible();
  });

  test('menú mobile se abre al clickear hamburguesa', async ({ page }) => {
    await page.goto(BASE);
    await page.locator('[aria-label="Menú"]').click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
  });
});
