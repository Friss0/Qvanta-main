const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:3002';

test.describe('Hatch — Sitio de la agencia', () => {
  test('carga sin errores de consola', async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.goto(BASE);
    await page.waitForLoadState('networkidle');
    expect(errors).toHaveLength(0);
  });

  test('navbar está presente', async ({ page }) => {
    await page.goto(BASE);
    await expect(page.locator('nav')).toBeVisible();
  });

  test('tiene algún CTA principal', async ({ page }) => {
    await page.goto(BASE);
    const cta = page.locator('a, button').filter({
      hasText: /contacto|empezá|hablemos|proyecto|trabajemos/i,
    }).first();
    await expect(cta).toBeVisible();
  });
});
