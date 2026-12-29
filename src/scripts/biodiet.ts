// Guía privada Bio Diet: comprueba el código del cliente, descifra el contenido y muestra la aplicación.
import { panel } from '../data/tienda';
type Opcion = { t: string; p: [string, number, string][] };
type Mes = {
  nombre: string; meta: string; antes?: { t: string; p: string; l: string[]; c: string }; entreno: string;
  momentos: { id: string; t: string; i: string; extra?: [string, number] }[];
  comidas: Record<string, Opcion[]>; semana: number[][]; alimentos: { si: Record<string, string[]>; no: Record<string, string[]> };
  rutinas: { id: string; t: string; d: string; e: string[][] }[]; recetas: { t: string; i: string[]; p: string[]; n: string }[]; guia: string[][];
};
type Guia = { dias: number; aviso: string; nota: string; alto: string[]; meses: Mes[] };
type Dia = { c: string[]; agua: number; gotas: number; rutina: boolean };
type Estado = { inicio: string; plan: 'base' | 'mas'; menu: number[][]; dias: Record<number, Dia>; compras: string[]; series: Record<string, number>; acepto: boolean };

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const CLAVE = 'bio-diet-codigo';
// Cada mes guarda su propio avance. El mes 1 conserva el nombre de siempre, para que nadie pierda lo que ya marcó.
const datos = (n = mes) => (n === 1 ? 'bio-diet' : `bio-diet-${n}`);
const leer = (k: string) => { try { return sessionStorage.getItem(k) || localStorage.getItem(k); } catch { return null; } };
const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const kcal = (n: number) => n.toLocaleString('es-CO');
const AGUA = 8;

let guia: Guia, g: Mes, e: Estado, mes = 1, sel = 1, pestana = 'hoy', filtro = '', rutina = 'A', reloj = 0;
const raiz = $('#guia');

async function abrir(codigo: string): Promise<Guia> {
  const x = JSON.parse($('#cifrado').textContent!);
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(codigo), 'PBKDF2', false, ['deriveKey']);
  const clave = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(x.sal), iterations: x.vueltas }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(x.iv) }, clave, bytes(x.datos))));
}

// ---- Estado guardado solo en este dispositivo ----
const guardado = (n: number): Partial<Estado> => { try { return JSON.parse(localStorage.getItem(datos(n)) || '{}') || {}; } catch { return {}; } };
function cargarEstado(n = mes) {
  mes = n; g = guia.meses[n - 1];
  const nuevo: Estado = { inicio: '', plan: guardado(1).plan || 'base', menu: g.semana.map((s) => [...s]), dias: {}, compras: [], series: {}, acepto: false };
  e = { ...nuevo, ...guardado(n) };
  const valido = Array.isArray(e.menu) && e.menu.length === 7 && e.menu.every((s) => s?.length === g.momentos.length && s.every((i, n) => !!g.comidas[g.momentos[n].id][i]));
  if (!valido) e.menu = nuevo.menu;
  sel = hoy();
}
const guardar = () => { try { localStorage.setItem(datos(), JSON.stringify(e)); } catch { /* sin almacenamiento */ } };
const medianoche = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
function van() {
  if (!e.inicio) return 1;
  const [a, m, d] = e.inicio.split('-').map(Number);
  return Math.max(1, Math.round((medianoche(new Date()) - new Date(a, m - 1, d).getTime()) / 864e5) + 1);
}
const hoy = () => Math.min(guia.dias, van());
const dia = (n: number): Dia => (e.dias[n] ||= { c: [], agua: 0, gotas: 0, rutina: false });
const avance = (n: number) => { const d = e.dias[n]; return d ? Math.round(((d.c.length + d.agua / AGUA + d.gotas / 3) / (g.momentos.length + 2)) * 100) : 0; };
const opcion = (s: number, m: number) => g.comidas[g.momentos[m].id][e.menu[s][m]];
const suma = (o: Opcion) => o.p.reduce((t, x) => t + x[1], 0);
const kcalComida = (s: number, m: number) => suma(opcion(s, m)) + (e.plan === 'mas' ? g.momentos[m].extra?.[1] || 0 : 0);
const kcalDia = (s: number) => g.momentos.reduce((t, _, m) => t + kcalComida(s, m), 0);

// ---- Vistas ----
const lista = (s: number, m: number) => [...opcion(s, m).p.map((x) => x[0]), ...(e.plan === 'mas' && g.momentos[m].extra ? [`<b>+ ${g.momentos[m].extra![0]}</b>`] : [])].map((x) => `<li>${x}</li>`).join('');
const planes = () => `<div class="planes" role="group" aria-label="Porciones"><button data-plan="base" aria-pressed="${e.plan === 'base'}">≈ 1.500 kcal</button><button data-plan="mas" aria-pressed="${e.plan === 'mas'}">≈ 1.850 kcal</button></div>`;
const chips = (l: string[]) => `<ul class="chips no">${l.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const aviso = () => `<p class="aviso"><b>Provisional.</b> ${guia.aviso}</p>`;

const vistas: Record<string, () => string> = {
  hoy() {
    if (!e.acepto) return `<div class="caja inicio">${g.antes ? `<h2>${g.antes.t}</h2><p>${g.antes.p}</p>${chips(g.antes.l)}` : '<h2>Antes de empezar</h2>'}${g.antes && guardado(1).acepto ? '' : `<p>Habla primero con tu médico y no sigas este plan por tu cuenta si tienes:</p>${chips(guia.alto)}`}${aviso()}<label class="acepto"><input type="checkbox" id="acepto"> ${g.antes?.c || 'Leí la información y consultaré con mi médico antes de empezar.'}</label><button class="boton" data-empezar disabled>${mes === 1 ? 'Comenzar mi día 1' : `Comenzar el mes ${mes}`}</button></div>`;
    const s = (sel - 1) % 7, d = dia(sel), p = avance(sel), h = hoy();
    const fin = van() > guia.dias ? `<div class="caja sigue"><h3>Terminaste el mes ${mes}</h3><p>${mes < guia.meses.length ? `Cuando hables con tu médico, sigue con el mes ${mes + 1}.` : 'Habla con tu médico para pasar a un plan que mantenga tu peso.'}</p>${mes < guia.meses.length ? `<button class="boton" data-mes="${mes + 1}">Ver el mes ${mes + 1}</button>` : ''}</div>` : '';
    return `${fin}<div class="caja dias" role="group" aria-label="Días del plan">${Array.from({ length: guia.dias }, (_, i) => { const n = i + 1, a = avance(n); return `<button data-dia="${n}" style="--p:${a}%" class="${n === h ? 'hoy' : ''} ${a >= 100 ? 'listo' : ''}" aria-pressed="${n === sel}" aria-label="Día ${n}, ${a} por ciento${n === h ? ', hoy' : ''}">${a >= 100 ? '✓' : n}</button>`; }).join('')}</div>
    <div class="dosc"><div class="caja anillo"><div class="aro" style="--p:${p}%"><span><b>${p}%</b>día ${sel}</span></div><p>${p >= 100 ? '¡Día completo! Buen trabajo.' : sel === h ? 'Tu avance de hoy' : `Avance del día ${sel}`}</p><small>≈ ${kcal(kcalDia(s))} kcal en el menú</small></div>
    <div class="caja"><h3>Agua <small>${d.agua} de ${AGUA} vasos</small></h3><div class="vasos">${Array.from({ length: AGUA }, (_, i) => `<button data-agua="${i + 1}" class="${i < d.agua ? 'si' : ''}" aria-label="${i + 1} vasos de agua" aria-pressed="${i < d.agua}"></button>`).join('')}</div>
    <h3>Complex <small>10 gotas antes de cada comida principal</small></h3><div class="gotas">${['Desayuno', 'Almuerzo', 'Cena'].map((x, i) => `<button data-gotas="${i + 1}" aria-pressed="${i < d.gotas}">${i < d.gotas ? '✓ ' : ''}${x}</button>`).join('')}</div></div></div>
    <div class="caja"><h3>Comidas del día ${sel}</h3>${g.momentos.map((m, i) => `<label class="comida"><input type="checkbox" data-comida="${m.id}" ${d.c.includes(m.id) ? 'checked' : ''}><span class="emo" aria-hidden="true">${m.i}</span><span><small>${m.t}</small><b>${opcion(s, i).t}</b><ul>${lista(s, i)}</ul></span><em>${kcalComida(s, i)} kcal</em></label>`).join('')}</div>${aviso()}`;
  },
  menu: () => `<div class="barra"><h2>Menú del mes ${mes}</h2>${planes()}</div><p>${guia.nota}</p><p>Toca «Cambiar» para elegir otro plato. El menú se repite cada semana.</p><div class="semana">${e.menu.map((_, s) => `<details ${s === (sel - 1) % 7 ? 'open' : ''}><summary><b>Día ${s + 1}</b><span>≈ ${kcal(kcalDia(s))} kcal</span></summary>${g.momentos.map((m, i) => `<div class="plato"><span class="emo" aria-hidden="true">${m.i}</span><div><small>${m.t} · ${kcalComida(s, i)} kcal</small><b>${opcion(s, i).t}</b><ul>${lista(s, i)}</ul></div><button data-cambiar="${s},${i}" aria-label="Cambiar ${m.t.toLowerCase()} del día ${s + 1}">Cambiar</button></div>`).join('')}</details>`).join('')}</div>${aviso()}`,
  alimentos: () => `<h2>¿Lo puedo comer en el mes ${mes}?</h2><input type="text" id="buscar" placeholder="Busca un alimento: pollo, arroz, gaseosa…" aria-label="Buscar un alimento" autocomplete="off"><div id="resultado">${alimentos()}</div>`,
  entrenar() {
    const r = g.rutinas.find((x) => x.id === rutina)!, total = r.e.length * 3, hechas = r.e.reduce((t, _, i) => t + (e.series[r.id + i] || 0), 0);
    return `<h2>Plan de ejercicio del mes ${mes}</h2><p>${g.entreno}</p><div class="rutinas" role="group" aria-label="Rutinas">${g.rutinas.map((x) => `<button data-rutina="${x.id}" aria-pressed="${x.id === rutina}"><b>${x.id}</b>${x.t}</button>`).join('')}</div>
    <div class="caja"><div class="barra"><div><h3>Rutina ${r.id}: ${r.t}</h3><p>${r.d}</p></div><strong>${hechas}/${total} series</strong></div><div class="progreso"><i style="width:${(hechas / total) * 100}%"></i></div>
    ${r.e.map((x, i) => { const n = e.series[r.id + i] || 0; return `<div class="ejercicio ${n === 3 ? 'listo' : ''}"><div><b>${x[0]}</b><span>3 series · ${x[1]}</span>${x[2] ? `<small>${x[2]}</small>` : ''}</div><div class="series">${[1, 2, 3].map((k) => `<button data-serie="${r.id + i},${k}" aria-pressed="${k <= n}" aria-label="${x[0]}, serie ${k}">${k <= n ? '✓' : k}</button>`).join('')}</div></div>`; }).join('')}
    <div class="descanso"><span id="reloj" role="timer">Descanso</span><button data-reloj="45">45 s</button><button data-reloj="60">60 s</button><button data-reiniciar>Reiniciar rutina</button></div><p id="anuncio" class="oculto" aria-live="assertive"></p>${hechas === total ? '<p class="logro">¡Rutina completa! 💪</p>' : ''}</div>`;
  },
  recetas: () => `<h2>Recetas del mes ${mes}</h2><p>Las calorías del menú son por porción. Si preparas una receta para varias personas, sirve solo tu parte.</p><div class="recetas">${g.recetas.map((r) => `<details><summary><b>${r.t}</b><span>${r.n}</span></summary><h4>Ingredientes</h4><ul>${r.i.map((x) => `<li>${x}</li>`).join('')}</ul><h4>Preparación</h4><ol>${r.p.map((x) => `<li>${x}</li>`).join('')}</ol></details>`).join('')}</div>`,
  compras() {
    const n: Record<string, number> = {};
    e.menu.forEach((s, i) => s.forEach((_, m) => opcion(i, m).p.forEach((x) => (n[x[2]] = (n[x[2]] || 0) + 1))));
    const k = Object.keys(n).sort((a, b) => a.localeCompare(b, 'es'));
    return `<div class="barra"><h2>Compras del mes ${mes}</h2><strong>${k.filter((x) => e.compras.includes(x)).length}/${k.length}</strong></div><p>Sale de tu menú de la semana. Si cambias un plato, la lista se actualiza.</p><div class="compras">${k.map((x) => `<label><input type="checkbox" data-compra="${x}" ${e.compras.includes(x) ? 'checked' : ''}><span>${x}</span><em>${n[x]} ${n[x] === 1 ? 'porción' : 'porciones'}</em></label>`).join('')}</div><button class="enlace" data-limpiar>Desmarcar todo</button>`;
  },
  guia: () => `<h2>Preguntas del mes ${mes}</h2>${g.guia.map((x) => `<details class="preg"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}<div class="caja alerta"><h3>Consulta primero con tu médico si tienes</h3>${chips(guia.alto)}</div>${aviso()}<button class="enlace" data-borrar>Borrar mi avance del mes ${mes} y empezar de nuevo</button>`,
};

const sinTilde = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function alimentos() {
  const q = sinTilde(filtro.trim());
  const bloque = (o: Record<string, string[]>, c: string) => Object.entries(o).map(([t, v]) => { const x = v.filter((a) => sinTilde(a).includes(q)); return x.length ? `<div class="caja ${c}"><h3>${t}</h3><ul class="chips ${c}">${x.map((a) => `<li>${a}</li>`).join('')}</ul></div>` : ''; }).join('');
  return bloque(g.alimentos.si, 'si') + bloque(g.alimentos.no, 'no') || '<p>No está en la lista. Pregúntanos por WhatsApp o consulta con tu médico.</p>';
}

function pintar(foco?: string) {
  raiz.querySelectorAll<HTMLButtonElement>('[role=tab]').forEach((b) => { const a = b.dataset.tab === pestana; b.setAttribute('aria-selected', String(a)); b.tabIndex = a ? 0 : -1; });
  raiz.querySelectorAll<HTMLButtonElement>('.bd-meses button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.mes! === mes)));
  $('#meta').innerHTML = `<b>Meta del mes ${mes}:</b> ${g.meta}`;
  const v = $('#vista'); v.setAttribute('aria-labelledby', 'tab-' + pestana);
  v.innerHTML = vistas[pestana]();
  if (foco) v.querySelector<HTMLElement>(foco)?.focus({ preventScroll: true });
}
function ir(t: string) { pestana = t; clearInterval(reloj); filtro = ''; pintar(); const b = $(`#tab-${t}`); b.focus({ preventScroll: true }); b.parentElement!.scrollTo({ left: b.offsetLeft - b.parentElement!.offsetLeft - 40 });
  const v = $('#vista').getBoundingClientRect().top; if (v < 0) scrollBy({ top: v - 150, behavior: 'instant' }); }

function contar(seg: number) {
  clearInterval(reloj);
  const fin = Date.now() + seg * 1000;
  const paso = () => {
    const r = document.querySelector('#reloj'); if (!r) return clearInterval(reloj);
    const q = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
    r.textContent = q ? `Descansa ${q} s` : '¡Siguiente serie!';
    if (!q) { clearInterval(reloj); navigator.vibrate?.([200, 100, 200]); $('#anuncio').textContent = 'Terminó el descanso'; }
  };
  paso(); reloj = window.setInterval(paso, 250);
}

function escuchar() {
  raiz.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>('button'); if (!b) return;
    const x = b.dataset, foco = (n: string) => `[data-${n}="${x[n]}"]`;
    const cambia = (f?: string) => { guardar(); pintar(f); };
    if (x.tab) ir(x.tab);
    else if (x.mes) { const abajo = !b.closest('.bd-meses'); cargarEstado(+x.mes); rutina = 'A'; clearInterval(reloj); filtro = ''; if (abajo) ir('hoy'); else pintar(); $(`.bd-meses [data-mes="${mes}"]`).focus({ preventScroll: !abajo }); }
    else if ('salir' in x) { try { sessionStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE); } catch { /* nada guardado */ } location.reload(); }
    else if ('empezar' in x) { const d = new Date(); e.acepto = true; e.inicio = [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); sel = 1; cambia('[data-dia="1"]'); }
    else if (x.dia) { sel = +x.dia; pintar(foco('dia')); }
    else if (x.agua) { const d = dia(sel); d.agua = d.agua === +x.agua ? d.agua - 1 : +x.agua; cambia(foco('agua')); }
    else if (x.gotas) { const d = dia(sel); d.gotas = d.gotas === +x.gotas ? d.gotas - 1 : +x.gotas; cambia(foco('gotas')); }
    else if (x.plan) { e.plan = x.plan as Estado['plan']; cambia(foco('plan')); }
    else if (x.cambiar) {
      const [s, m] = x.cambiar.split(',').map(Number), abiertos = [...raiz.querySelectorAll<HTMLDetailsElement>('.semana details')].map((d) => d.open);
      const n = g.comidas[g.momentos[m].id].length; e.menu[s][m] = (e.menu[s][m] + 1) % n;
      // La fruta de la tarde no repite la de la mañana.
      if ((m === 1 || m === 3) && opcion(s, 1).t === opcion(s, 3).t) e.menu[s][m] = (e.menu[s][m] + 1) % n;
      guardar(); pintar(); raiz.querySelectorAll<HTMLDetailsElement>('.semana details').forEach((d, i) => (d.open = abiertos[i])); raiz.querySelector<HTMLElement>(foco('cambiar'))?.focus({ preventScroll: true });
    }
    else if (x.rutina) { rutina = x.rutina; clearInterval(reloj); pintar(foco('rutina')); }
    else if (x.serie) { const [id, k] = x.serie.split(','); const subio = (e.series[id] || 0) < +k; e.series[id] = e.series[id] === +k ? +k - 1 : +k; cambia(foco('serie')); if (subio) contar(45); }
    else if (x.reloj) contar(+x.reloj);
    else if ('reiniciar' in x) { Object.keys(e.series).filter((s) => s[0] === rutina).forEach((s) => delete e.series[s]); clearInterval(reloj); cambia(`[data-rutina="${rutina}"]`); }
    else if ('limpiar' in x) { e.compras = []; cambia(); }
    else if ('borrar' in x && confirm(`¿Borrar tu avance del mes ${mes} en este dispositivo?`)) { try { localStorage.removeItem(datos()); } catch { /* nada guardado */ } cargarEstado(); ir('hoy'); }
  });
  raiz.addEventListener('change', (ev) => {
    const i = ev.target as HTMLInputElement;
    if (i.id === 'acepto') $<HTMLButtonElement>('[data-empezar]').disabled = !i.checked;
    const poner = (l: string[], v: string) => (i.checked ? [...new Set([...l, v])] : l.filter((x) => x !== v));
    if (i.dataset.comida) { const d = dia(sel); d.c = poner(d.c, i.dataset.comida); guardar(); pintar(`[data-comida="${i.dataset.comida}"]`); }
    if (i.dataset.compra) { e.compras = poner(e.compras, i.dataset.compra); guardar(); pintar(`[data-compra="${i.dataset.compra}"]`); }
  });
  raiz.addEventListener('input', (ev) => { const i = ev.target as HTMLInputElement; if (i.id === 'buscar') { filtro = i.value; $('#resultado').innerHTML = alimentos(); } });
  raiz.addEventListener('keydown', (ev) => {
    const t = (ev.target as HTMLElement).closest<HTMLElement>('[role=tab]'); if (!t || !['ArrowRight', 'ArrowLeft'].includes(ev.key)) return;
    const l = [...raiz.querySelectorAll<HTMLElement>('[role=tab]')]; ir(l[(l.indexOf(t) + (ev.key === 'ArrowRight' ? 1 : l.length - 1)) % l.length].dataset.tab!);
  });
}

function mostrar() {
  // Abre en el último mes que la persona ya empezó.
  cargarEstado(Math.max(1, ...guia.meses.map((_, i) => (guardado(i + 1).inicio ? i + 1 : 1))));
  $('#publica').hidden = true; raiz.hidden = false;
  escuchar(); pintar(); scrollTo({ top: 0, behavior: 'instant' });
}

// Cada cliente tiene su propio código, que se comprueba en el panel. El código general sigue abriendo la guía directamente.
class NoVale extends Error {}
const forma = $<HTMLFormElement>('#acceso'), error = $('#error'), campo = $<HTMLInputElement>('#codigo'), boton = $<HTMLButtonElement>('button', forma);
const normal = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
async function entrar(codigo: string): Promise<Guia> {
  if (/^BIO[A-Z2-9]{16}$/.test(normal(codigo))) return abrir(normal(codigo)).catch(() => { throw new NoVale('Ese código no es válido. Revísalo o pídenos el tuyo por WhatsApp.'); });
  const r = await fetch(`${panel}/api/web/acceso`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ codigo, tienda: forma.dataset.tienda }) });
  if (r.status === 404) throw new NoVale('Ese código no es válido. Revísalo o pídenos el tuyo por WhatsApp.');
  if (r.status === 429) throw new Error('Hiciste muchos intentos. Espera 15 minutos y vuelve a probar.');
  if (!r.ok) throw new Error('No pudimos comprobar tu código. Intenta de nuevo en un momento.');
  return abrir(normal((await r.json()).llave)).catch(() => { throw new Error('No pudimos abrir tu guía. Escríbenos por WhatsApp y te ayudamos.'); });
}
const olvidar = () => { try { sessionStorage.removeItem(CLAVE); localStorage.removeItem(CLAVE); } catch { /* nada guardado */ } };
async function intentar(codigo: string, recordar: boolean | null) {
  error.textContent = ''; boton.disabled = true; boton.textContent = 'Abriendo…';
  try {
    guia = await entrar(codigo);
    if (recordar !== null) { olvidar(); try { (recordar ? localStorage : sessionStorage).setItem(CLAVE, codigo); } catch { /* sin almacenamiento */ } }
    mostrar(); if (recordar !== null) $('#tab-hoy').focus({ preventScroll: true });
  } catch (x) {
    // Solo se olvida el código si dejó de servir, no si falló el internet.
    if (x instanceof NoVale && recordar === null) olvidar();
    campo.value = codigo;
    error.textContent = x instanceof TypeError || !(x as Error).message ? 'No pudimos comprobar tu código. Revisa tu internet e intenta de nuevo.' : (x as Error).message;
    if (recordar !== null) campo.focus();
  }
  boton.disabled = false; boton.textContent = 'Entrar a Bio Diet';
}
forma.addEventListener('submit', (ev) => { ev.preventDefault(); intentar(campo.value.trim(), $<HTMLInputElement>('#recordar').checked); });
// El enlace que recibe el cliente trae su código después de #. Se quita de la dirección apenas se lee.
let delEnlace = '';
try { delEnlace = decodeURIComponent(location.hash.slice(1)).trim(); } catch { /* enlace incompleto */ }
if (/^[\p{L}\p{N} .-]{6,40}$/u.test(delEnlace) && !document.getElementById(delEnlace)) { history.replaceState(null, '', location.pathname + location.search); intentar(delEnlace, true); }
else { const previo = leer(CLAVE); if (previo) intentar(previo, null); }
