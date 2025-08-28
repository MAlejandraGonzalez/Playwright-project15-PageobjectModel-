import { expect } from '@playwright/test';

async function assertTitle(page, titulo) {
    const webTitle = await page.title()
    expect(webTitle).toBe(titulo)
}

async function assertTexto(elemento, texto) {
      expect(elemento).toBe(texto)
}

module.exports = {assertTitle,assertTexto}