import { chromium } from 'playwright';

(async () => {
    const browser = await chromium.launch({ headless: false }) // lanzamos el navegador

    // Contexto 1: abrir chrome y cerrar en 5seg
    const googleContext = await browser.newContext()
    const googlePage = await googleContext.newPage()
    await googlePage.goto('https://www.google.com')
    await googlePage.waitForTimeout(5000);
    console.log("contexto 1 de google abierto")

    // Contexto 2: abrir wikipedia
    const wikiContext = await browser.newContext()
    const wikiPage = await wikiContext.newPage()
    await wikiPage.goto("https://www.wikipedia.org")
    await wikiPage.waitForTimeout(3000)
    console.log("contexto 1 de wikipedia abierto")

    await browser.close()
    console.log("navegadores cerrados")
})();