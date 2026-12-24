// Cifra privado/biodiet.json (no se sube a GitHub) en src/data/biodiet.cifrado.json.
// Uso: node scripts/cifrar-biodiet.mjs          conserva el código actual
//      node scripts/cifrar-biodiet.mjs --nuevo  crea otro código y deja sin efecto el anterior
import { webcrypto as c } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const raiz = new URL('../', import.meta.url);
const f = (p) => new URL(p, raiz);
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 símbolos, sin I, O, 0 ni 1
const b64 = (x) => Buffer.from(x).toString('base64');

if (process.argv.includes('--nuevo') || !existsSync(f('privado/codigo.txt'))) {
  const azar = [...c.getRandomValues(new Uint8Array(16))].map((n) => LETRAS[n % 32]).join('');
  writeFileSync(f('privado/codigo.txt'), 'BIO-' + azar.match(/.{4}/g).join('-') + '\n');
}
const codigo = readFileSync(f('privado/codigo.txt'), 'utf8').toUpperCase().replace(/[^A-Z0-9]/g, '');
const vueltas = 600000;
const sal = c.getRandomValues(new Uint8Array(16));
const iv = c.getRandomValues(new Uint8Array(12));
const base = await c.subtle.importKey('raw', new TextEncoder().encode(codigo), 'PBKDF2', false, ['deriveKey']);
const clave = await c.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: vueltas }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const texto = JSON.stringify(JSON.parse(readFileSync(f('privado/biodiet.json'), 'utf8')));
const datos = await c.subtle.encrypt({ name: 'AES-GCM', iv }, clave, new TextEncoder().encode(texto));
writeFileSync(f('src/data/biodiet.cifrado.json'), JSON.stringify({ vueltas, sal: b64(sal), iv: b64(iv), datos: b64(datos) }) + '\n');
console.log('Guía cifrada. El código está en privado/codigo.txt');
