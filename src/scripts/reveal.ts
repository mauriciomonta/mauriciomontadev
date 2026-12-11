/** Entrada y salida suave de los bloques marcados con data-reveal. */
export function initReveal() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)),
    { rootMargin: '-6% 0px -6% 0px', threshold: 0.05 },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}
