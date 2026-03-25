import { chromium } from 'playwright';

(async () => {
    const browser = await chromium.launch({ headless: false }) // lanzamos el navegador

    // Contexto 1: abrir chrome y cerrar en 5seg
    const googleContext = await browser.newContext()
    const playwrightPage = await googleContext.newPage()
    await playwrightPage.goto('https://www.playwright.dev')
    
        // seleccionar un campo y rellenar
    await playwrightPage.fill("#APjFqb", "Documentacion de playwright")
    await playwrightPage.press("#APjFqb", "Enter")

        // esperar a que los resultados se carguen
    await playwrightPage.waitForSelector("h3")
    await playwrightPage.click("text=Installation")
    await playwrightPage.click("text=Community")

    browser.close
})();