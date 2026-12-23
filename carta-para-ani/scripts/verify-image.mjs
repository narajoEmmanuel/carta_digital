import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const png = await readFile(new URL('../public/assets/carta_principal_v2.png', import.meta.url));
const expected = '2b4d8f93d24a025a3187b594066360716d1c5325843b8ff1c2ae5811f36d4a9f';
const actual = createHash('sha256').update(png).digest('hex');
if (actual !== expected) {
  throw new Error('La portada aprobada no es idéntica al PNG original. No se debe publicar.');
}
console.log('Portada aprobada intacta.');

const christmas = await readFile(new URL('../public/assets/portada_navidad_aprobada.png', import.meta.url));
const christmasExpected = '37013db2c7c5c111f5365ae3490c6af37b9945c5b1bd6936769fbc71e6e17cf6';
if (createHash('sha256').update(christmas).digest('hex') !== christmasExpected) {
  throw new Error('La portada de Navidad aprobada no es idéntica al PNG original.');
}
console.log('Portada de Navidad aprobada intacta.');
