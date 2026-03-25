import { test, expect } from '@playwright/test';

test.only("Esta es la primer prueba", async ({page}) => { // .only -> solo se ejecuta ese test
  await page.goto("https://www.google.com")
  const title = await page.title();

  expect(title).toBe("Google")
})

test.skip("Esta prueba no se ejecutara", async ({page}) => { // .skip solo se saltea ese test
  await page.goto("https://example.com")
  await expect(page).toHaveTitle("Example Domain")
})

// test = funcion
//.only, .skip, .fixme, etc = anotaciones de playwright, semanticamente son metodos estaticos de test 