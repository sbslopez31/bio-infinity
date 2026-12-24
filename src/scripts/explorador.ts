const caja = document.querySelector<HTMLElement>('#explorar');
const todos = <T extends HTMLElement = HTMLElement>(s: string) => [...(caja?.querySelectorAll<T>(s) || [])];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Complex: burbujas de ingredientes
const burbujas = todos<HTMLButtonElement>('.burbuja');
if (burbujas.length) {
  const vistos = new Set([0]);
  let actual = 0, grupo = 'todos';
  const activas = () => burbujas.filter((b) => grupo === 'todos' || b.dataset.g === grupo);
  const ver = (i: number) => {
    actual = i; vistos.add(i);
    burbujas.forEach((b, n) => { b.setAttribute('aria-pressed', String(n === i)); b.classList.toggle('vista', vistos.has(n)); });
    todos('[data-ficha]').forEach((f, n) => (f.hidden = n !== i));
    caja!.querySelector('[data-vistos]')!.textContent = String(vistos.size);
    const s = caja!.querySelector('[data-sigue]')!;
    s.textContent = vistos.size === burbujas.length ? '¡Ya conoces la fórmula! Ver otra vez' : 'Siguiente ingrediente';
  };
  burbujas.forEach((b, i) => b.addEventListener('click', () => ver(i)));
  caja!.querySelector('[data-sigue]')!.addEventListener('click', () => {
    const l = activas(), pos = l.indexOf(burbujas[actual]);
    ver(burbujas.indexOf(l[(pos + 1) % l.length]));
  });
  todos<HTMLButtonElement>('[data-grupo]').forEach((g) => g.addEventListener('click', () => {
    grupo = g.dataset.grupo!;
    todos('[data-grupo]').forEach((x) => x.setAttribute('aria-pressed', String(x === g)));
    burbujas.forEach((b) => { const fuera = !activas().includes(b); b.classList.toggle('fuera', fuera); b.disabled = fuera; });
    if (!activas().includes(burbujas[actual])) ver(burbujas.indexOf(activas()[0]));
  }));
}

// Essential H2: tableta efervescente
const soltar = caja?.querySelector<HTMLButtonElement>('[data-soltar]');
if (soltar) {
  const zona = caja!.querySelector<HTMLElement>('.vaso-zona')!, agua = caja!.querySelector('.agua')!, crono = caja!.querySelector('[data-crono]')!;
  const fase = (n: number) => todos('[data-fase]').forEach((f, i) => f.classList.toggle('activa', i === n));
  const DURA = quieto ? 1200 : 7000;
  soltar.addEventListener('click', () => {
    soltar.disabled = true; zona.classList.remove('lista'); zona.classList.add('cae'); fase(0); crono.textContent = 'La tableta entra al agua';
    const t0 = performance.now() + 700; let ultima = 0, dicho = false;
    const paso = (t: number) => {
      const k = (t - t0) / DURA;
      if (k >= 0 && k < 1) {
        if (!dicho) { dicho = true; fase(1); crono.textContent = 'Disolviéndose, cerca de 1 minuto'; zona.classList.add('activa'); }
        if (!quieto && t - ultima > 70) {
          ultima = t;
          const b = document.createElement('i'), d = 4 + Math.random() * 12;
          b.style.cssText = `width:${d}px;height:${d}px;left:${50 + (Math.random() - 0.5) * 60}%;animation-duration:${1.2 + Math.random() * 1.4}s`;
          b.addEventListener('animationend', () => b.remove()); agua.append(b);
        }
      }
      if (k < 1) return requestAnimationFrame(paso);
      zona.classList.remove('cae', 'activa'); zona.classList.add('lista'); fase(2);
      crono.textContent = '¡Listo! Bébela de inmediato'; soltar.disabled = false; soltar.textContent = 'Repetir';
    };
    requestAnimationFrame(paso);
  });
}
todos('.voltear button').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));

// Kit: recorrido del día
todos('[data-hora]').forEach((b) => b.addEventListener('click', () => {
  todos('[data-hora]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  todos('[data-momento]').forEach((m) => (m.hidden = m.dataset.momento !== b.dataset.hora));
  caja!.querySelector<HTMLElement>('.dia-kit')!.style.setProperty('--cielo', b.dataset.cielo!);
}));
