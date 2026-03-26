import { test, expect, chromium } from "@playwright/test";

/* 
test = objeto (importado) de playwright, recibe "title" del test y funcion asincrona.
  .beforeEach = método de "test", antes de ejecutar cada test, hacé lo sig. 
*/
test("Login exitoso", async () => {
  const browser = await chromium.launch({ headless: false }); // lanzamos el navegador

  const googleContext = await browser.newContext();
  const saucedemoPage = await googleContext.newPage();

  await saucedemoPage.goto("https://www.saucedemo.com/");
  /* expect = funcion de asercion, expectativa de éxito */
  await expect(saucedemoPage.getByText("Swag Labs")).toBeVisible();

  const usernameInput = saucedemoPage.getByPlaceholder("Username");
  const passwordInput = saucedemoPage.getByPlaceholder("Password");
  const loginButton = saucedemoPage.getByText("Login");

  await usernameInput.fill("standard_user");
  await passwordInput.fill("secret_sauce");
  await loginButton.press("Enter");
});

test("validar login saucedemo", async ({ page }) => {
  const title = page.getByText("Swag Labs");

  await expect(title).toBeVisible();
});
