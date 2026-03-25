import { chromium } from 'playwright';

(async () => {
    const browser = await chromium.launch({ headless: false })
    const context = await browser.newContext();

    const googlePage = await context.newPage();
    await googlePage.goto("http://www.google.com")

    const facebookPage = await context.newPage();
    await facebookPage.goto("http://www.facebook.com")

    await googlePage.bringToFront();

    const areaTextoGoogle = googlePage.locator('textarea.gLFyf');
    await areaTextoGoogle.waitFor();
    await areaTextoGoogle.fill('Linux');
    await areaTextoGoogle.press('Enter')

    const emailInput = facebookPage.locator('input[name="email"]');
    const passInput = facebookPage.locator('input[name="pass"]')

    await facebookPage.bringToFront();
    await emailInput.fill('prueba@gmail.com')
    await passInput.fill('12345678')

    console.log('prueba finalizada')

})();