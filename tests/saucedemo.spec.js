import { test } from '@playwright/test';
import miselementos from "../selectores/mis_selectores" // importo los selectores
const {assertTitle,assertTexto} = require('../metodos/pom')  // convoco al pom.js
const fs = require("fs") // incorporar la librería fs (File System = manejo de archivos)
var archivo = './datos/pruebas.json' // conecto con el archivo
var archivoJson = JSON.parse(fs.readFileSync(archivo)) // procesar el archivo en formato Json

test.beforeEach('Voy a la web', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('Sauce Test', async ({ page }) => {
for(const usu_y_clave of archivoJson.casos){ // lee de un renglon a la vez
  var {usuario,clave} = usu_y_clave
  await page.locator(miselementos.elementos.txt_usuario).fill(usuario);
  await page.locator(miselementos.elementos.txt_clave).fill(clave);
  await page.locator(miselementos.elementos.btn_ingresar).click();
  await page.getByRole(miselementos.elementos.btn_menu.btn_role, 
                             { name: miselementos.elementos.btn_menu.btn_nombre }).click();
  await page.locator(miselementos.elementos.btn_out).click();
  assertTitle(page,'Swag Labs')
  const texto_mensaje = await page.locator(miselementos.elementos.mensaje).textContent()
  assertTexto(texto_mensaje,'Password for all users:')
}
});

