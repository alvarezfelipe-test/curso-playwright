import { chromium } from 'playwright';

(async () => {
    const browser = await chromium.launch({ headless: false }) // lanzamos el navegador

    // Contexto 1: abrir chrome y cerrar en 5seg
    const googleContext = await browser.newContext()
    const w3Page = await googleContext.newPage()
    await w3Page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_iframe')

    const iframe = w3Page.getByTitle('W3Schools Free Online Web Tutorials')

    if(iframe){
        await iframe.click()
        console.log("se hizo click en el iframe")
    }

    browser.close
})();