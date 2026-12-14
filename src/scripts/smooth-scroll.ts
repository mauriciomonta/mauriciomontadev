import Lenis from 'lenis';
import { prefersReducedMotion } from './motion';

/** Scroll suave con Lenis y navegación por anclas. Devuelve null si el usuario pide menos movimiento. */
export function initSmoothScroll(): Lenis | null {
  const reduce = prefersReducedMotion();
  let lenis: Lenis | null = null;

  if (!reduce) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const raf = (time: number) => { lenis!.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const target = id === '#top' ? null : document.querySelector<HTMLElement>(id);
      if (id !== '#top' && !target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target ?? 0, { offset: target ? -72 : 0 });
      else (target ?? document.body).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  return lenis;
}
