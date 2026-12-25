// Página de preguntas: buscador, temas y guía tipo chat. Las respuestas ya están en el HTML; aquí solo se filtran o copian.
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const limpio = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const grupos = [...document.querySelectorAll<HTMLElement>('[data-grupo]')];
const fichas = grupos.flatMap((g) => [...g.querySelectorAll('details')].map((d) => ({ d, tema: g.dataset.grupo!, q: d.querySelector('summary')!.textContent!, texto: limpio(d.textContent! + ' ' + g.querySelector('h2')!.textContent) })));
const campo = $<HTMLInputElement>('#pf-q'), wa = $<HTMLAnchorElement>('#pf-wa');
const VACIAS = new Set(['como', 'que', 'cual', 'cuanto', 'cuando', 'donde', 'puedo', 'para', 'los', 'las', 'una', 'uno', 'con', 'por', 'del', 'mi', 'el', 'la', 'de', 'en', 'se', 'es', 'un', 'y', 'o', 'a', 'me', 'si', 'hay', 'tiene', 'son']);
// Palabras que la gente usa y que no están escritas igual en las respuestas.
const IGUAL: Record<string, string> = { domicilio: 'envio', despacho: 'envio', flete: 'envio', llega: 'entrega', plata: 'pago', credito: 'tarjeta', contraentrega: 'contra entrega', efectivo: 'contra entrega', soacha: 'contra entrega', valor: 'cuesta', garantia: 'devol', cambio: 'devol', dosis: 'gotas', embarazada: 'embarazo', bebe: 'lactancia', rastrear: 'rastre', dieta: 'biodiet', pastillas: 'tableta', pastilla: 'tableta', ingredientes: 'contiene' };
let tema = '';

function filtrar() {
  let claves = limpio(campo.value).split(/[^a-z0-9]+/).filter((p) => p.length > 1 && !VACIAS.has(p)).map((p) => IGUAL[p] || (p.length > 4 ? p.replace(/(es|s)$/, '') : p));
  let n = 0;
  for (const f of fichas) {
    const ver = (!tema || f.tema === tema) && claves.every((c) => f.texto.replace('bio diet', 'biodiet').includes(c));
    f.d.hidden = !ver; if (ver) n++;
  }
  grupos.forEach((g) => (g.hidden = !g.querySelector('details:not([hidden])')));
  // Con una búsqueda precisa, la primera respuesta se abre sola.
  if (claves.length && n && n <= 3) fichas.find((f) => !f.d.hidden)!.d.open = true;
  $('#pf-nada').hidden = n > 0;
  $('#pf-cuenta').textContent = n === 1 ? '1 pregunta' : `${n} preguntas`;
  wa.href = `https://wa.me/${wa.dataset.wa}?text=${encodeURIComponent('Hola, tengo una pregunta: ' + campo.value.trim())}`;
}
const elegir = (t: string) => { tema = t; document.querySelectorAll<HTMLElement>('[data-tema]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tema === t))); };
campo.addEventListener('input', () => { if (campo.value) elegir(''); filtrar(); });
campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') { campo.blur(); $('.pf-cuerpo').scrollIntoView(); } });
document.querySelectorAll<HTMLElement>('[data-tema]').forEach((b) => b.addEventListener('click', () => { campo.value = ''; elegir(b.dataset.tema!); filtrar(); $('.pf-lista').scrollIntoView({ block: 'start' }); }));

// Enlace directo a una pregunta, por ejemplo /preguntas-frecuentes/#demora
const abrir = () => { const d = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d instanceof HTMLDetailsElement) { d.open = true; d.scrollIntoView({ block: 'center' }); } };
addEventListener('hashchange', abrir); abrir();

// ---- Guía tipo chat ----
const hilo = $('#chat-hilo'), op = $('#chat-op'), otra = $('#chat-otra'), inicio = op.innerHTML;
const globo = (de: 'bio' | 'yo', nodo: string | Node) => { const p = document.createElement('p'); p.className = 'globo ' + de; p.append(nodo); hilo.append(p); hilo.scrollTop = p.offsetTop - hilo.offsetTop - 12; };
const respuesta = (d: HTMLElement) => { const f = document.createDocumentFragment(); d.querySelector('p')!.childNodes.forEach((n) => f.append(n.cloneNode(true))); return f; };
const vistas = new Set<string>();
const boton = (t: string, dato: string, v: string) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.dataset[dato] = v; return b; };
function opciones(t: string) {
  const l = fichas.filter((f) => f.tema === t && !vistas.has(f.d.id)).map((f) => boton(f.q, 'chatQ', f.d.id));
  op.replaceChildren(...l, boton('← Otro tema', 'chatInicio', '1'));
  op.scrollTop = 0; op.querySelector('button')?.focus({ preventScroll: true });
}
op.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button'); if (!b) return;
  otra.hidden = false;
  if (b.dataset.chatTema) { globo('yo', b.textContent!.trim()); globo('bio', '¿Qué quieres saber?'); opciones(b.dataset.chatTema); }
  else if (b.dataset.chatQ) { const f = fichas.find((x) => x.d.id === b.dataset.chatQ)!; vistas.add(f.d.id); globo('yo', f.q); globo('bio', respuesta(f.d)); opciones(f.tema); }
  else { op.innerHTML = inicio; globo('bio', 'Claro. ¿Qué otro tema te interesa?'); op.querySelector('button')?.focus({ preventScroll: true }); }
});
otra.addEventListener('click', () => { vistas.clear(); hilo.replaceChildren(); globo('bio', '¡Hola! ¿Sobre qué tema tienes dudas?'); op.innerHTML = inicio; otra.hidden = true; op.querySelector('button')?.focus({ preventScroll: true }); });
