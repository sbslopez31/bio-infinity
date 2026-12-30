// Precio y disponibilidad según el panel. Si el panel no responde, queda lo que ya trae la página.
import { ahorroKit, panel, pesos, productos, wa, type Producto } from '../data/tienda';

const CLAVE = 'bio-catalogo', TIENDA = 'https://productosbioinfinity.com', MINUTO = 6e4;
/** Lo demás que responde el panel: el regalo de bienvenida y la clave pública del control antirrobots. */
type Extra = { regalo: { valor: number; tipo: string } | null; robot: string };
let otros: Extra = { regalo: null, robot: '' };
export const extra = () => otros;
const ponerExtra = (r: Partial<Extra>) => { otros = { regalo: r.regalo || null, robot: r.robot || '' }; document.dispatchEvent(new CustomEvent('extra')); };
type Datos = Record<string, { precio: number; estado: Producto['estado'] }>;
const todos = (q: string) => [...document.querySelectorAll<HTMLElement>(q)];
const original = new Map<HTMLElement, string>();
let ahorros: Text[] | null = null;

// El ahorro del kit aparece dentro de varios textos: se buscan una vez y se actualizan.
function verAhorro(nuevo: number) {
  if (!ahorros) {
    if (nuevo === ahorroKit) return;
    ahorros = [];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (w.currentNode.nodeValue!.includes(pesos(ahorroKit)) && !w.currentNode.parentElement!.closest('script, style')) { ahorros.push(w.currentNode as Text); original.set(w.currentNode.parentElement!, w.currentNode.nodeValue!); }
  }
  for (const t of ahorros) {
    const caja = t.parentElement!.closest<HTMLElement>('.ahorro, li, p');
    if (caja) caja.hidden = nuevo <= 0;
    t.nodeValue = original.get(t.parentElement!)!.replace(pesos(ahorroKit), pesos(Math.max(0, nuevo)));
  }
}

function aplicar(datos: Datos) {
  productos.forEach((p, n) => {
    const d = datos?.[p.id];
    if (!d || !Number.isFinite(d.precio) || d.precio <= 0) return;
    p.precio = Math.round(d.precio); p.estado = d.estado;
    const hay = d.estado === 'disponible', oculto = d.estado === 'oculto', falta = oculto ? 'No disponible' : 'Agotado';
    todos(`[data-precio="${p.slug}"]`).forEach((e) => (e.textContent = pesos(p.precio)));
    todos(`[data-agregar="${p.slug}"]`).forEach((e) => {
      if (!original.has(e)) original.set(e, e.innerHTML);
      (e as HTMLButtonElement).disabled = !hay; e.innerHTML = hay ? original.get(e)! : falta + (e.querySelector('.oculto')?.outerHTML || '');
      const tarjeta = e.closest<HTMLElement>('.tarjeta'); if (tarjeta) tarjeta.hidden = oculto;
    });
    todos(`[data-pedir="${p.slug}"]`).forEach((e) => {
      const texto = e.querySelector<HTMLElement>('[data-texto]')!;
      if (!original.has(texto)) original.set(texto, texto.textContent!);
      texto.textContent = hay ? original.get(texto)! : 'Preguntar cuándo llega';
      (e as HTMLAnchorElement).href = wa(hay ? `Hola, quiero pedir ${p.nombre} (${pesos(p.precio)}, envío gratis).` : `Hola, ¿cuándo vuelve a estar disponible ${p.nombre}?`);
    });
    todos(`.tabla-comp tr > :nth-child(${n + 2})`).forEach((e) => (e.hidden = oculto));
    if (document.body.dataset.producto === p.slug) todos('script[type="application/ld+json"]').forEach((e) => {
      const j = JSON.parse(e.textContent!), o = (j['@graph'] || []).find((x: { '@type': string }) => x['@type'] === 'Product')?.offers;
      if (o) { o.price = p.precio; o.availability = `https://schema.org/${hay ? 'InStock' : 'OutOfStock'}`; e.textContent = JSON.stringify(j); }
    });
  });
  const v = (s: string) => productos.find((p) => p.slug === s)!.precio;
  verAhorro(v('complex') + v('h2') - v('kit-bio-infinity'));
  document.dispatchEvent(new CustomEvent('carrito'));
}

export function iniciarCatalogo() {
  if (!panel) return;
  let g: ({ hora: number; datos: Datos } & Partial<Extra>) | null = null;
  try { g = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch { /* dato dañado: se ignora */ }
  const edad = g ? Date.now() - g.hora : Infinity;
  if (g && edad < 1440 * MINUTO) { aplicar(g.datos); ponerExtra(g); }
  if (edad >= 0 && edad < MINUTO) return;
  fetch(`${panel}/api/web/catalogo?tienda=${encodeURIComponent(TIENDA)}`, { signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.json() : null)).then((r) => {
    if (!r?.productos) return;
    aplicar(r.productos); ponerExtra(r);
    try { localStorage.setItem(CLAVE, JSON.stringify({ hora: Date.now(), datos: r.productos, regalo: r.regalo, robot: r.robot })); } catch { /* navegación privada estricta */ }
  }).catch(() => { /* sin panel: quedan los precios de la página */ });
}
