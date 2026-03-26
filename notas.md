### PLAYWRIGHT

## Modos de funcionamiento
1. Capacidad de ejecucion headless (sin interfaz grafica), consume menos recursos.
2. Capacidad de ejecucion headfull, se ejecuta mediante el navegador con muestras visuales de como se ejecutan los casos, consume mas recursos.

## Casos de uso tipicos
- Pruebas E2E
- Pruebas de regresion y smoke test
- Pruebas de APIs
- Integracion con entornos continuos (jenkigs, github actions, azure devops)
- Web Scraping (hacer pruebas de una pag. web y obtener datos)
- Compatible con navegadores (Chromium, Firefox, WebKit (safari), Edge)

## Instalacion
1. Version LTS de NodeJs
2. Ejecutar comando --> npm init playwright@latest

## Carpetas
1. test: debemos de incluir todos los test
2. package.json: archivo de config.
3. playwright.config.ts: archivo de config. para playwright
    actualizar prop "type": "module"

## Comandos defaults
1. npx playwright test: corre todos los test de la carpeta "test"
2. npx playwright test example: corre un test especificado
3. npx playwright test --debug: ejecuta los test en modo debug, pausando los test en los momentos donde haya un bug
4. npx playwright codegen: genera codigo automatizado

## Context = Contexto
Es como una ventana de incógnito con su propio conjunto de cookies, localStorage/sessionStorage, cache, permisos, geolocalización, idioma, user agent, viewport, etc.
