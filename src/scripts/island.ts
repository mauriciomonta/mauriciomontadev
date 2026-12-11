type State = 'full' | 'mini' | 'open';

const LABELS: Record<string, string> = {
  top: 'Inicio',
  'sobre-mi': 'Sobre mí',
  servicios: 'Servicios',
  proceso: 'Cómo trabajo',
  preguntas: 'Preguntas',
  contacto: 'Contacto',
};

/**
 * Navegación tipo Dynamic Island.
 * - Escritorio: expandida arriba de todo, al subir y con el mouse encima; compacta al bajar.
 * - Celular: siempre compacta; al tocarla se abre el menú.
 * El tamaño de la cápsula se anima entre las medidas reales del contenido de cada estado.
 */
export function initIsland(root: HTMLElement) {
  const shell = root.querySelector<HTMLElement>('[data-shell]')!;
  const layers = Object.fromEntries(
    [...root.querySelectorAll<HTMLElement>('[data-layer]')].map((l) => [l.dataset.layer, l]),
  ) as Record<State, HTMLElement>;
  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]')!;
  const currentLabel = root.querySelector<HTMLElement>('[data-current]')!;
  const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-link]')];
  const mobile = matchMedia('(max-width: 760px)');

  let state: State = 'full';
  let hovering = false;
  let lastY = scrollY;

  const size = (s: State) => {
    shell.style.width = `${layers[s].offsetWidth}px`;
    shell.style.height = `${layers[s].offsetHeight}px`;
  };

  const setState = (s: State) => {
    if (s === state && shell.style.width) return;
    state = s;
    root.dataset.state = s;
    (Object.keys(layers) as State[]).forEach((k) => {
      const on = k === s;
      layers[k].setAttribute('aria-hidden', String(!on));
      layers[k].inert = !on;
      layers[k].querySelectorAll<HTMLElement>('a, button').forEach((el) => (el.tabIndex = on ? 0 : -1));
    });
    toggle.setAttribute('aria-expanded', String(s === 'open'));
    size(s);
  };

  const resting = (): State => {
    if (mobile.matches) return 'mini';
    if (hovering || scrollY < innerHeight * 0.6) return 'full';
    return scrollY < lastY ? 'full' : 'mini';
  };

  // Scroll: compacta al bajar, expande al subir.
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    if (state !== 'open') {
      const next: State = mobile.matches ? 'mini' : y < innerHeight * 0.6 || y < lastY ? 'full' : hovering ? 'full' : 'mini';
      setState(next);
    }
    lastY = y;
  }, { passive: true });

  root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; if (!mobile.matches) setState('full'); } });
  root.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovering = false; setState(resting()); } });

  toggle.addEventListener('click', () => setState(state === 'open' ? 'mini' : mobile.matches ? 'open' : 'full'));
  root.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => a.addEventListener('click', () => { if (state === 'open') setState('mini'); }));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state === 'open') { setState('mini'); toggle.focus(); } });
  document.addEventListener('click', (e) => { if (state === 'open' && !root.contains(e.target as Node)) setState('mini'); });

  // Sección actual: resalta el link y actualiza la etiqueta de la versión compacta.
  const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      currentLabel.textContent = LABELS[id] ?? 'Inicio';
      links.forEach((l) => l.classList.toggle('active', l.dataset.link === id));
      if (state !== 'full') size(state);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));

  const reflow = () => { shell.style.width = ''; setState(resting()); size(state); };
  mobile.addEventListener('change', reflow);
  addEventListener('resize', () => size(state));
  document.fonts?.ready.then(() => size(state));

  state = resting();
  setState(state);
  size(state);
}
