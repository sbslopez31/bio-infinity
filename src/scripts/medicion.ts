// Medición de anuncios. Nada se carga hasta que haya identificadores en tienda.ts y el visitante acepte.
import { medicion, productos } from '../data/tienda';

type Datos = { valor?: number; productos?: string[] };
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
const esReal = /(^|\.)productosbioinfinity\.com$/.test(location.hostname);

export function evento(tipo: string, d: Datos = {}) {
  if (!cargado) return;
  const [meta, google] = NOMBRES[tipo];
  const ids = d.productos || [];
  if (medicion.metaPixel) w.fbq('track', meta, { currency: 'COP', value: d.valor || 0, content_ids: ids, content_type: 'product' });
  if (medicion.ga4) w.gtag('event', google, { currency: 'COP', value: d.valor || 0, items: ids.map((id) => ({ item_id: id })) });
}

/** Anuncio o enlace de llegada, por ejemplo "instagram / kit-enero". */
export const origen = () => leer(sessionStorage, 'bio-origen') || '';

function guardarOrigen() {
  const q = new URLSearchParams(location.search);
  const partes = ['utm_source', 'utm_campaign', 'utm_content'].map((k) => (q.get(k) || '').replace(/[^\p{L}\p{N} _.-]/gu, '').slice(0, 40)).filter(Boolean);
  if (partes.length) guardar(sessionStorage, 'bio-origen', partes.join(' / '));
}

function cargar() {
  if (cargado || !hayMedicion || !esReal) return;
  cargado = true;
  const poner = (src: string) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
  if (medicion.metaPixel) {
    const f: any = (w.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); });
    w._fbq = f; f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    poner('https://connect.facebook.net/es_LA/fbevents.js');
    w.fbq('set', 'autoConfig', false, medicion.metaPixel); // sin eventos automáticos: solo los de esta lista
    w.fbq('init', medicion.metaPixel);
    w.fbq('track', 'PageView');
  }
  if (medicion.ga4) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date());
    w.gtag('config', medicion.ga4, { allow_google_signals: false, allow_ad_personalization_signals: false });
    poner(`https://www.googletagmanager.com/gtag/js?id=${medicion.ga4}`);
  }
  const p = productos.find((x) => x.slug === document.body.dataset.producto);
  if (p) evento('producto', { valor: p.precio, productos: [p.slug] });
}

export function iniciarMedicion() {
  guardarOrigen();
  const aviso = document.querySelector<HTMLElement>('#cookies');
  const permiso = leer(localStorage, 'bio-medicion');
  if (permiso === 'si') cargar();
  else if (aviso && !permiso) aviso.hidden = false;
  document.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    const decision = el.closest<HTMLElement>('[data-permitir]')?.dataset.permitir;
    if (decision) {
      guardar(localStorage, 'bio-medicion', decision);
      if (aviso) aviso.hidden = true;
      if (decision === 'si') cargar();
      else if (cargado) location.reload();
      return;
    }
    if (el.closest('[data-cookies]') && aviso) { aviso.hidden = false; aviso.querySelector('button')?.focus(); return; }
    const a = el.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    if (!a) return;
    if (origen() && !a.dataset.origen) {
      const u = new URL(a.href);
      u.searchParams.set('text', `${u.searchParams.get('text') || 'Hola'}\n(Origen: ${origen()})`);
      a.href = u.href.replace(/\+/g, '%20'); a.dataset.origen = '1';
    }
    const p = productos.find((x) => x.slug === document.body.dataset.producto);
    evento('whatsapp', p ? { valor: p.precio, productos: [p.slug] } : {});
  });
}
