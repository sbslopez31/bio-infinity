// Control antirrobots de Cloudflare. Casi nadie lo ve: solo pide un toque cuando tiene dudas. Se descarga al empezar a llenar un formulario.
const RUTA = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let carga: Promise<any> | null = null;
const traer = () => (carga ||= new Promise((si) => {
  const s = document.createElement('script'), fin = (x: any) => { if (!x) { carga = null; s.remove(); } si(x); };
  s.src = RUTA; s.async = true; s.onload = () => fin((window as any).turnstile || null); s.onerror = () => fin(null); setTimeout(() => { if (!(window as any).turnstile) fin(null); }, 8000); document.head.append(s);
}));

export function robot(caja: HTMLElement, accion: string) {
  let id = '', clave = '', valor = '', pide = false, avisa: (() => void) | null = null;
  const listo = (v: string) => { valor = v; pide = false; if (v) avisa?.(); };
  const preparar = async (k: string) => {
    if (!k || clave === k) return;
    clave = k; const t = await traer(); if (!t) { clave = ''; return; }
    if (id) t.remove(id);
    try { id = t.render(caja, { sitekey: k, action: accion, appearance: 'interaction-only', language: 'es', theme: 'light', size: caja.clientWidth < 300 ? 'compact' : 'flexible', callback: listo, 'expired-callback': () => listo(''), 'error-callback': () => { listo(''); return true; }, 'before-interactive-callback': () => { pide = true; } }) || ''; } catch { clave = ''; }
  };
  return {
    preparar,
    /** Está esperando que la persona marque la casilla. */
    esperaToque: () => pide && !valor,
    /** La ficha que ya esté lista, sin esperar. */
    yaLista() {
      const v = valor; valor = ''; if (v) try { (window as any).turnstile.reset(id); } catch { /* se pide al volver a enviar */ }
      return v;
    },
    /** Cada ficha sirve una vez: al tomarla se pide otra. */
    async ficha(k: string, espera = 9000) {
      if (!k && !clave) return '';
      await preparar(k); if (!clave) return '';
      if (!valor) await new Promise<void>((r) => { avisa = r; setTimeout(r, espera); });
      const v = valor; avisa = null; valor = ''; if (v) try { (window as any).turnstile.reset(id); } catch { /* se pide al volver a enviar */ }
      return v;
    },
  };
}
