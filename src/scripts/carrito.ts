// Carrito guardado en el navegador del cliente: { slug: cantidad }.
import { productos, pesos } from '../data/tienda';
import { evento } from './medicion';

const CLAVE = 'bio-carrito';
const MAX = 20;
export type Linea = { slug: string; id: string; nombre: string; precio: number; img: string; cantidad: number };

export function lineas(): Linea[] {
  let guardado: Record<string, unknown> = {};
  try { guardado = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch { /* carrito dañado: se empieza vacío */ }
  return productos.flatMap((p) => {
    const cantidad = Math.min(MAX, Math.floor(Number(guardado[p.slug]) || 0));
    return cantidad > 0 && (p.estado || 'disponible') === 'disponible' ? [{ slug: p.slug, id: p.id, nombre: p.nombre, precio: p.precio, img: p.imagenes[0].src, cantidad }] : [];
  });
}
// Lo que estaba en el carrito y ya no se puede comprar.
function faltantes() {
  let g: Record<string, unknown> = {};
  try { g = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch { /* carrito dañado */ }
  return productos.filter((p) => Number(g[p.slug]) > 0 && p.estado && p.estado !== 'disponible').map((p) => p.nombre);
}
export const total = () => lineas().reduce((s, l) => s + l.precio * l.cantidad, 0);

export function fijar(slug: string, cantidad: number) {
  const datos = Object.fromEntries(lineas().map((l) => [l.slug, l.cantidad]));
  datos[slug] = Math.max(0, Math.min(MAX, Math.floor(cantidad) || 0));
  if (!datos[slug]) delete datos[slug];
  try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* navegación privada estricta */ }
  document.dispatchEvent(new CustomEvent('carrito'));
}
export function sumar(slug: string, cantidad = 1) {
  fijar(slug, (lineas().find((l) => l.slug === slug)?.cantidad || 0) + cantidad);
}

function pintar() {
  const ls = lineas();
  const unidades = ls.reduce((s, l) => s + l.cantidad, 0);
  document.querySelectorAll('[data-carrito-numero]').forEach((e) => (e.textContent = String(unidades)));
  document.querySelectorAll('[data-carrito-total]').forEach((e) => (e.textContent = pesos(total())));
  document.querySelectorAll<HTMLElement>('[data-con-productos]').forEach((e) => (e.hidden = !ls.length));
  document.querySelectorAll<HTMLElement>('[data-carrito-vacio]').forEach((e) => (e.hidden = !!ls.length));
  const no = faltantes();
  document.querySelectorAll<HTMLElement>('[data-carrito-aviso]').forEach((e) => { e.hidden = !no.length; e.textContent = no.length ? `${no.join(' y ')} ${no.length > 1 ? 'no están disponibles' : 'no está disponible'} por ahora. Lo quitamos de tu pedido.` : ''; });
  document.querySelectorAll('[data-carrito-lista]').forEach((lista) => {
    lista.innerHTML = ls.map((l) => `
      <li class="linea">
        <img src="${l.img}" alt="" width="72" height="72">
        <div><a href="/producto/${l.slug}/">${l.nombre}</a><span>${pesos(l.precio)}</span>
          <div class="cantidad">
            <button type="button" data-fijar="${l.slug}" data-n="${l.cantidad - 1}" aria-label="Quitar una unidad de ${l.nombre}">−</button>
            <b>${l.cantidad}</b>
            <button type="button" data-fijar="${l.slug}" data-n="${l.cantidad + 1}" aria-label="Agregar una unidad de ${l.nombre}">+</button>
            <button type="button" class="quitar" data-fijar="${l.slug}" data-n="0">Eliminar</button>
          </div></div>
        <strong>${pesos(l.precio * l.cantidad)}</strong>
      </li>`).join('');
  });
}

export function iniciar() {
  const panel = document.querySelector<HTMLDialogElement>('#carrito');
  document.addEventListener('click', (ev) => {
    const el = ev.target as HTMLElement;
    const agregar = el.closest<HTMLElement>('[data-agregar]');
    const fij = el.closest<HTMLElement>('[data-fijar]');
    if (agregar) {
      const campo = document.querySelector<HTMLInputElement>('#cantidad');
      const n = agregar.hasAttribute('data-usa-cantidad') && campo ? Math.max(1, Number(campo.value) || 1) : 1;
      const slug = agregar.dataset.agregar!;
      sumar(slug, n);
      evento('carrito', { valor: (productos.find((p) => p.slug === slug)?.precio || 0) * n, productos: [[slug, n]] });
      if (panel && !panel.open) panel.showModal();
    } else if (fij) {
      // La lista se vuelve a dibujar: se devuelve el foco al mismo botón para quien usa teclado.
      const lista = fij.closest('[data-carrito-lista]'), n = [...(lista?.querySelectorAll('[data-fijar]') || [])].indexOf(fij);
      fijar(fij.dataset.fijar!, Number(fij.dataset.n));
      (lista?.querySelectorAll<HTMLElement>('[data-fijar]')[n] || lista?.querySelector<HTMLElement>('a'))?.focus();
    }
    else if (el.closest('[data-abrir-carrito]')) panel?.showModal();
    else if (el.closest('[data-cerrar-carrito]') || el === panel) panel?.close();
  });
  document.addEventListener('carrito', pintar);
  window.addEventListener('storage', pintar);
  pintar();
}
