// Aviso de cookies, tarjeta del regalo de bienvenida y cupón que llega desde el correo.
import { panel } from '../data/tienda';
import { extra } from './catalogo';
import { decidirMedicion, eleccion, esReal } from './medicion';
import { robot } from './robot';

const leer = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const guardar = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
// La X vale mientras se pasa de una página a otra. Al recargar o volver a entrar, la oferta sale otra vez.
const cerrada = (v?: boolean) => { try { if (v !== undefined) { if (v) sessionStorage.setItem('bio-oferta', 'x'); else sessionStorage.removeItem('bio-oferta'); } return !!sessionStorage.getItem('bio-oferta'); } catch { return false; } };
const uno = <T extends HTMLElement>(q: string) => document.querySelector<T>(q);

export function iniciarAvisos() {
  // ---- Cookies: Google y Meta solo se cargan si la persona lo permite ----
  const cookies = uno<HTMLDialogElement>('#cookies')!, libre = location.pathname.includes('/politicas');
  const elegir = (si: boolean) => { cookies.close(); decidirMedicion(si); setTimeout(ofrecer, 2500); };
  cookies.querySelector('[data-permitir]')!.addEventListener('click', () => elegir(true));
  cookies.querySelector('[data-rechazar]')!.addEventListener('click', () => elegir(false));
  document.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-cookies]')) { if (cookies.open) cookies.close(); cookies.classList.remove('libre'); cookies.showModal(); } });
  // En Políticas no se oscurece la página, para poder leer antes de elegir.
  if (!eleccion()) { if (libre) { cookies.classList.add('libre'); cookies.show(); } else cookies.showModal(); }

  // ---- Cupón que trae el enlace del correo: queda puesto para el final de la compra ----
  const u = new URL(location.href), cupon = (u.searchParams.get('cupon') || '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 40);
  if (cupon) { guardar('bio-cupon', cupon); guardar('bio-regalo', 'no'); u.searchParams.delete('cupon'); history.replaceState(history.state, '', u); }
  const aviso = uno('#cupon-puesto');
  if (cupon && aviso) { aviso.querySelector('b')!.textContent = cupon; aviso.hidden = false; aviso.querySelector('button')!.addEventListener('click', () => (aviso.hidden = true)); }

  // ---- Tarjeta y ventana del regalo ----
  const tarjeta = uno('#oferta-bio'), ventana = uno<HTMLDialogElement>('#regalo');
  if (!tarjeta || !ventana) return;
  const f = ventana.querySelector('form')!, listo = ventana.querySelector<HTMLElement>('.regalo-listo')!, error = f.querySelector<HTMLElement>('[role=alert]')!, boton = f.querySelector<HTMLButtonElement>('.boton')!;
  const control = robot(f.querySelector<HTMLElement>('.robot')!, 'cupon');
  const entrada = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (entrada?.type === 'reload' || (entrada?.type !== 'back_forward' && !document.referrer.startsWith(location.origin + '/'))) cerrada(false);
  function ofrecer() {
    const g = extra().regalo || (esReal ? null : { valor: 5, tipo: '%' });
    // Quien ya pidió su cupón no la vuelve a ver.
    if (!tarjeta || !g || cookies.open || !eleccion() || leer('bio-regalo') === 'no' || cerrada() || (aviso && !aviso.hidden)) return;
    document.querySelectorAll('[data-rebaja]').forEach((e) => (e.textContent = g.tipo === '$' ? '$' + Math.round(g.valor).toLocaleString('es-CO') : g.valor + '%'));
    tarjeta.hidden = false;
  }
  if (eleccion()) setTimeout(ofrecer, 4000);
  document.addEventListener('extra', () => { if (eleccion()) setTimeout(ofrecer, 2500); });
  tarjeta.querySelector('[data-cerrar]')!.addEventListener('click', () => { tarjeta.hidden = true; cerrada(true); });
  tarjeta.querySelector('[data-abrir]')!.addEventListener('click', () => { ventana.showModal(); control.preparar(extra().robot); });
  ventana.addEventListener('click', (e) => { if (e.target === ventana || (e.target as HTMLElement).closest('[data-cerrar]')) ventana.close(); });
  let pedido = false;
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); if (boton.disabled) return;
    const d = new FormData(f), correo = String(d.get('correo') || '').trim(); error.textContent = '';
    if (!/^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(correo)) { error.textContent = 'Revisa tu correo. Ejemplo: nombre@correo.com'; f.querySelector<HTMLInputElement>('[name=correo]')!.focus(); return; }
    if (control.esperaToque() && !pedido) { pedido = true; error.textContent = 'Marca la casilla para confirmar que eres una persona.'; return; }
    boton.disabled = true; const texto = boton.textContent; boton.textContent = 'Enviando…';
    try {
      if (esReal) {
        let k = extra().robot, r: Response, j: { error?: string; robot?: string } = {};
        for (let i = 0; ; i++) {
          r = await fetch(`${panel}/api/web/bienvenida`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ correo, acepta: d.has('acepta'), empresa: d.get('empresa'), ficha: await control.ficha(k) }) });
          if (r.ok) break;
          j = await r.json().catch(() => ({})); if (r.status === 403 && j.robot && i === 0) k = j.robot; else throw new Error(j.error || 'No pudimos enviar el cupón. Intenta de nuevo.');
        }
      }
      guardar('bio-regalo', 'no'); ventana.querySelector('[data-a]')!.textContent = correo;
      f.hidden = true; listo.hidden = false; tarjeta.hidden = true; listo.querySelector('h2')!.focus();
    } catch (x) { error.textContent = x instanceof TypeError ? 'No hay conexión. Intenta de nuevo.' : (x as Error).message; }
    boton.disabled = false; boton.textContent = texto;
  });
}
