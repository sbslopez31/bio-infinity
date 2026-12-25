// Adapta dist/ para verlo en GitHub Pages (https://usuario.github.io/<repo>/).
// Solo es para la vista previa: lo que se sube al hosting es dist/ sin este paso.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = '/' + (process.argv[2] || 'bio-infinity').replace(/^\/|\/$/g, '');
const dist = new URL('../dist/', import.meta.url).pathname;

for (const nombre of readdirSync(dist, { recursive: true })) {
  if (!/\.(html|css|js)$/.test(nombre)) continue;
  const ruta = join(dist, nombre);
  let t = readFileSync(ruta, 'utf8');
  if (nombre.endsWith('.html')) {
    t = t.replace(/, \/img\//g, `, ${base}/img/`); // segunda foto de cada srcset
    t = t.replace(/<meta name="robots"[^>]*>/g, '').replace('</title>', '</title><meta name="robots" content="noindex">');
  }
  t = t
    .replace(/(\s(?:href|src|data-src)=["'])\/(?!\/)/g, `$1${base}/`)
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${base}/`)
    .replace(/(["'`])\/(img|_astro)\//g, `$1${base}/$2/`);
  writeFileSync(ruta, t);
}
for (const f of ['.htaccess', 'robots.txt', 'sitemap-index.xml', 'sitemap-0.xml']) rmSync(join(dist, f), { force: true });
console.log('Vista previa lista en', base + '/');
