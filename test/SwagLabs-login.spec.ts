import { test, expect, chromium } from "@playwright/test";

/* 
test = objeto (importado) de playwright, recibe "title" del test y funcion asincrona.
  .beforeEach = método de "test", antes de ejecutar cada test, hacé lo sig. 
*/
test.beforeEach(async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await expect(page.getByText("Swag Labs")).toBeVisible();
});

test("Login exitoso como usuario", async ({page}) => {
  const usernameInput = page.getByPlaceholder("Username");
  const passwordInput = page.getByPlaceholder("Password");
  const loginButton = page.locator('[data-test="login-button"]')

  await usernameInput.fill("standard_user");
  await passwordInput.fill("secret_sauce");
  await loginButton.click()

  const title = page.getByText("Swag Labs");

  await expect(title).toBeVisible();
  await expect(page.getByText("Products")).toBeVisible();
  await expect(page).toHaveURL(/inventory.html/);
});

test("Validar usuario bloqueado", async ({ page }) => {
  const usernameInput = page.getByPlaceholder("Username");
  const passwordInput = page.getByPlaceholder("Password");
  const loginButton = page.locator('[data-test="login-button"]')

  await usernameInput.fill("locked_out_user");
  await passwordInput.fill("secret_sauce");
  await loginButton.click();

  const errorMessage = "Epic sadface: Sorry, this user has been locked out."
  const divError = page.locator(".error-message-container.error")
  const buttonError = page.locator('[data-test="error-button"]');
  
  await expect(divError).toBeVisible();
  await expect(divError).toHaveCSS('background-color', 'rgb(226, 35, 26)');
  await expect(page.getByText(errorMessage)).toBeVisible();
  await expect(buttonError).toBeVisible();
});

/*
  .getByTestId() = busca atributo llamado data-test
  
  await page.locator('#user-name').fill('standard_user');
  await page.locator('.login_logo').isVisible();
  await page.locator('.input_error.login_logo').fill('texto');

  Etiqueta + Clase = page.locator('input.input_error')
  Etiqueta + ID = page.locator('input#login-button')
  Atributo genérico = page.locator('[name="password"]')
*/

/*
1️⃣Busca un elemento con clase "error" DENTRO de ".error-message-container"
const divError = page.locator(".error-message-container error"); 

2️⃣Busca UN solo elemento que tenga AMBAS clases
const divError = page.locator(".error-message-container.error"); 
*/