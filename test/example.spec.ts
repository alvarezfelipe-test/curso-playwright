import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

/* 
getByRole('link', { name: 'Get started' })
Busca un enlace (<a> con role="link") cuyo nombre accesible (el texto visible/etiqueta aria) sea “Get started”.


getByRole('heading', { name: 'Installation' })
Busca un encabezado (<h1>, <h2>, etc.) cuyo nombre accesible sea “Installation”.
*/