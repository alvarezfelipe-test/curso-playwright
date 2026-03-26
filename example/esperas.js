import { chromium } from 'playwright';

(async () => {
  const broswer = await chromium.launch({ headless: false })
  const context = await broswer.newContext();
  const page = await context.newPage();

  await page.goto("https://facebook.com")
  page.setDefaultTimeout(5000)  // espera implicita

  const emailInput = facebookPage.locator('input[name="email"]');
  const passInput = facebookPage.locator('input[name="pass"]')
  
  await Promise.all([
    page.waitForURL("https://facebook.com"),
    page.click("#u_0_5_cF")
  ]) // espera explicita

  await page.waitForSelector("#userNavigationLabel")  // espera condicional
  broswer.close();

})()