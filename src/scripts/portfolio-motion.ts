import { prefersReducedMotion } from './motion';

/**
 * Capa de motion del diseño "portfolio":
 * - [data-split]   texto que entra palabra por palabra desde una máscara al aparecer en pantalla.
 * - [data-scrub]   párrafo cuyas palabras se "encienden" según el avance del scroll.
 * - [data-letters] palabra gigante que sube letra por letra.
 * - [data-drift]   líneas del hero que se separan en X al bajar (data-drift = dirección).
 * - .row           filas de servicios que entran desde los costados.
 * - [data-magnetic-btn] botones que siguen levemente al cursor.
 * Todo se apaga con prefers-reduced-motion.
 */
export function initPortfolioMotion() {
  if (prefersReducedMotion()) {
    document.documentElement.classList.add('rm');
    return;
  }

  // Partir textos en palabras (o letras) envueltas en una máscara.
  const split = (el: HTMLElement, by: 'word' | 'letter') => {
    const text = el.textContent ?? '';
    el.setAttribute('aria-label', text.trim());
    el.textContent = '';
    const parts = by === 'word' ? text.trim().split(/\s+/) : [...text];
    parts.forEach((p, i) => {
      const mask = document.createElement('span');
      mask.className = 'm-mask';
      mask.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = 'm-in';
      inner.style.setProperty('--i', String(i));
      inner.textContent = p;
      mask.append(inner);
      el.append(mask);
      if (by === 'word' && i < parts.length - 1) el.append(' ');
    });
  };
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => split(el, 'word'));
  document.querySelectorAll<HTMLElement>('[data-letters]').forEach((el) => split(el, 'letter'));

  // Al entrar en pantalla, se marca .is-in (una sola vez: la entrada es el gesto, no se repite).
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-split], [data-letters], .row, .eyebrow').forEach((el) => io.observe(el));

  // Párrafos que se encienden con el scroll.
  const scrubs = [...document.querySelectorAll<HTMLElement>('[data-scrub]')].map((el) => {
    const words = (el.textContent ?? '').trim().split(/\s+/);
    el.setAttribute('aria-label', words.join(' '));
    el.textContent = '';
    const spans = words.map((w, i) => {
      const s = document.createElement('span');
      s.className = 'm-w';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = w;
      el.append(s);
      if (i < words.length - 1) el.append(' ');
      return s;
    });
    return { el, spans };
  });

  const drifts = [...document.querySelectorAll<HTMLElement>('[data-drift]')];

  const onScroll = () => {
    const vh = innerHeight;
    // Hero: cada línea se corre en X según cuánto se bajó dentro del primer viewport.
    const p = Math.min(1, scrollY / vh);
    drifts.forEach((d) => { d.style.transform = `translate3d(${p * 12 * Number(d.dataset.drift)}vw,0,0)`; d.style.opacity = String(1 - p * 0.6); });
    // Párrafos: progreso de 0 a 1 mientras el bloque cruza del 85% al 35% de la pantalla.
    scrubs.forEach(({ el, spans }) => {
      const r = el.getBoundingClientRect();
      const t = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.6)));
      const lit = Math.round(t * spans.length);
      spans.forEach((s, i) => s.classList.toggle('on', i < lit));
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Imán: todo lo clickeable sigue al cursor mientras está encima y vuelve con un rebote elástico.
  // Se excluyen los elementos anchos (filas, preguntas) y el botón del menú, que ya se mueve con su píldora.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const targets = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>('[data-magnet], [data-magnetic-btn], a, button, .pill span').forEach((el) => {
      if (el.matches('[data-menu-toggle], .skip') || el.closest('[data-no-magnet]')) return;
      if (el.getBoundingClientRect().width > 420) return;
      targets.add(el);
    });
    targets.forEach((el) => {
      const k = Number(el.dataset.strength ?? (el.matches('.pill-btn, [data-magnet], .arrow, .btn') ? 0.4 : 0.3));
      if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
      const rest = ', background-color .2s ease, color .2s ease, box-shadow .2s ease, opacity .3s ease';
      const settle = 'transform .7s cubic-bezier(.18,1.55,.3,1)' + rest;
      el.style.transition = settle;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transition = 'transform .25s cubic-bezier(.22,1,.36,1)' + rest;
        el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * k}px, ${(e.clientY - r.top - r.height / 2) * k}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transition = settle; el.style.transform = ''; });
    });
  }
}
