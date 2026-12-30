// Medición de visitas y anuncios. Google y Meta se cargan solo si hay identificadores en tienda.ts y la persona permitió las cookies.
// El conteo de Shobs no usa cookies ni guarda quién visita, así que no depende de esa elección.
import { medicion, panel, productos } from '../data/tienda';

type Datos = { valor?: number; productos?: [slug: string, cantidad: number][] };
const NOMBRES: Record<string, [meta: string, google: string]> = {
  producto: ['ViewContent', 'view_item'],
  carrito: ['AddToCart', 'add_to_cart'],
  pago: ['InitiateCheckout', 'begin_checkout'],
  whatsapp: ['Contact', 'contact'],
  pedido: ['Lead', 'generate_lead'], // pedido enviado por WhatsApp; la venta se confirma al recibir la transferencia
};
const w = window as any;
const leer = (s: Storage, k: string) => { try { return s.getItem(k); } catch { return null; } };
const guardar = (s: Storage, k: string, v: string) => { try { s.setItem(k, v); } catch { /* sin almacenamiento */ } };
const hayMedicion = !!(medicion.metaPixel || medicion.ga4);
let cargado = false;
// La web de prueba muestra el aviso, pero no envía visitas a las cuentas reales.
export const esReal = /(^|\.)productosbioinfinity\.com$/.test(location.hostname);

/** Suma en el panel, una sola vez por visita. Solo viaja la acción y el anuncio de llegada, nada de la persona. */
const contados = new Set<string>();
function contar(e: string) {
  if (!esReal || navigator.webdriver || contados.has(e) || (leer(sessionStorage, 'bio-cuenta') || '').split(',').includes(e)) return;
  contados.add(e); guardar(sessionStorage, 'bio-cuenta', [leer(sessionStorage, 'bio-cuenta'), e].filter(Boolean).join(','));
  fetch(`${panel}/api/web/medida`, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, body: JSON.stringify({ e, o: fuente() }) }).catch(() => { /* sin conexión: no se cuenta */ });
}

export function evento(tipo: string, d: Datos = {}) {
  // El enlace de WhatsApp que sale al terminar la compra ya es un pedido: no se cuenta otra vez.
  if (tipo !== 'pedido' && !(tipo === 'whatsapp' && document.querySelector('[data-whatsapp]'))) contar(tipo);
  if (!cargado) return;
  const [meta, google] = NOMBRES[tipo];
  // El identificador es el mismo de la ficha y del catálogo, para que Google y Meta reconozcan cada producto.
  const lista = (d.productos || []).flatMap(([slug, n]) => { const p = productos.find((x) => x.slug === slug); return p ? [{ p, n }] : []; });
  if (medicion.metaPixel) w.fbq('track', meta, { currency: 'COP', value: d.valor || 0, content_type: 'product', content_ids: lista.map(({ p }) => p.slug), contents: lista.map(({ p, n }) => ({ id: p.slug, quantity: n, item_price: p.precio })) });
  if (medicion.ga4) w.gtag('event', google, { currency: 'COP', value: d.valor || 0, items: lista.map(({ p, n }) => ({ item_id: p.slug, item_name: p.nombre, item_brand: 'Bio Infinity', price: p.precio, quantity: n })) });
}

/** Anuncio o enlace de llegada, por ejemplo "instagram / kit-enero". */
export const origen = () => leer(sessionStorage, 'bio-origen') || '';
/** Igual que el anterior y, si no hubo anuncio, desde qué clase de página llegó. */
export const fuente = () => origen() || leer(sessionStorage, 'bio-fuente') || '';

function guardarOrigen() {
  const q = new URLSearchParams(location.search);
  const partes = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => (q.get(k) || '').replace(/[^\p{L}\p{N} _.-]/gu, '').slice(0, 40)).filter(Boolean);
  // Si el anuncio no trae etiquetas, se reconoce por la marca que agregan Google y Meta al enlace.
  if (!partes.length) { if (['gclid', 'gbraid', 'wbraid'].some((k) => q.has(k))) partes.push('google', 'anuncio'); else if (q.has('fbclid') && !origen()) partes.push('meta'); }
  if (partes.length) guardar(sessionStorage, 'bio-origen', partes.join(' / '));
  let de = ''; try { de = new URL(document.referrer).hostname; } catch { /* entró directo */ }
  if (de && de !== location.hostname && !leer(sessionStorage, 'bio-fuente')) guardar(sessionStorage, 'bio-fuente', /(^|\.)(google|bing|yahoo|duckduckgo|ecosia)\./.test(de) ? 'Buscadores' : /(^|\.)(facebook|instagram)\.com$/.test(de) ? 'meta' : 'Otra página');
}

function cargar() {
  if (cargado || !hayMedicion || !esReal) return;
  cargado = true;
  // Las herramientas se descargan cuando la página ya se ve, para no frenarla. Lo que pase antes queda en espera y se envía después.
  const poner = (src: string, nombre: string) => {
    let puesto = false;
    const ya = () => { if (puesto) return; puesto = true; const s = document.createElement('script'); s.async = true; s.src = src; s.onload = () => contar(nombre); document.head.append(s); };
    const luego = () => setTimeout(ya, 2500);
    if (document.readyState === 'complete') luego(); else addEventListener('load', luego, { once: true });
    ['pointerdown', 'keydown', 'scroll'].forEach((x) => addEventListener(x, ya, { once: true, passive: true }));
  };
  if (medicion.metaPixel) {
    const f: any = (w.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); });
    w._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    poner('https://connect.facebook.net/es_LA/fbevents.js', 'meta');
    w.fbq('set', 'autoConfig', false, medicion.metaPixel); // sin eventos automáticos: solo los de esta lista
    w.fbq('init', medicion.metaPixel);
    w.fbq('track', 'PageView');
  }
  if (medicion.ga4) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date());
    w.gtag('config', medicion.ga4, { allow_google_signals: false, allow_ad_personalization_signals: false });
    poner(`https://www.googletagmanager.com/gtag/js?id=${medicion.ga4}`, 'google');
  }
  const p = productos.find((x) => x.slug === document.body.dataset.producto);
  if (p) evento('producto', { valor: p.precio, productos: [[p.slug, 1]] });
}

/** Lo que la persona eligió en el aviso: 'si', 'no' o nada todavía. */
export const eleccion = () => leer(localStorage, 'bio-medicion') || '';
const verEleccion = () => document.querySelectorAll('[data-cookies-estado]').forEach((e) => (e.textContent = eleccion() ? `Hoy las tienes ${eleccion() === 'si' ? 'permitidas' : 'rechazadas'}.` : ''));
export function decidirMedicion(si: boolean) {
  guardar(localStorage, 'bio-medicion', si ? 'si' : 'no'); verEleccion();
  if (si) return cargar();
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((c) => /^_(ga|fb|gcl)/.test(c)).forEach((c) => ['', '; domain=.' + location.hostname].forEach((d) => { document.cookie = `${c}=; path=/; max-age=0${d}`; }));
  if (cargado) location.reload(); // para que dejen de funcionar en esta misma página
}

export function iniciarMedicion() {
  guardarOrigen();
  contar('visita');
  if (eleccion() === 'si') cargar(); else if (document.body.dataset.producto) contar('producto');
  verEleccion();
  document.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    const a = el.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    if (!a) return;
    if (origen() && !a.dataset.origen) {
      const u = new URL(a.href);
      u.searchParams.set('text', `${u.searchParams.get('text') || 'Hola'}\n(Origen: ${origen()})`);
      a.href = u.href.replace(/\+/g, '%20'); a.dataset.origen = '1';
    }
    const p = productos.find((x) => x.slug === document.body.dataset.producto);
    evento('whatsapp', p ? { valor: p.precio, productos: [[p.slug, 1]] } : {});
  });
}
