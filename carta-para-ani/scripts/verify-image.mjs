import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const png = await readFile(new URL('../public/assets/carta_principal_v2.png', import.meta.url));
const expected = '2b4d8f93d24a025a3187b594066360716d1c5325843b8ff1c2ae5811f36d4a9f';
const actual = createHash('sha256').update(png).digest('hex');
if (actual !== expected) {
  throw new Error('La portada aprobada no es idéntica al PNG original. No se debe publicar.');
}
console.log('Portada aprobada intacta.');
