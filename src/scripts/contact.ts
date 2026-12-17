import { inquiryErrors, type Inquiry } from '@/lib/inquiry';

const QUESTIONS = ['servicio', 'detalle', 'nombre', 'email'] as const;
const SUMMARY = QUESTIONS.length; // pantalla de revisión
const SENT = SUMMARY + 1;         // pantalla final

/** Envía la consulta a /api/contact. Si el backend no está configurado, abre el correo del visitante. */
async function sendInquiry(d: Inquiry, fallbackEmail: string): Promise<'api' | 'mailto'> {
  try {
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    if (r.ok) return 'api';
  } catch { /* sin conexión o sin backend */ }
  const body = `Necesito: ${d.servicio.join(', ')}\n\nQuiero resolver:\n${d.detalle}\n\nNombre: ${d.nombre}\nEmail: ${d.email}`;
  location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent('Consulta web — ' + d.nombre)}&body=${encodeURIComponent(body)}`;
  return 'mailto';
}

export function initContact(form: HTMLFormElement) {
  const $ = <T extends Element>(sel: string) => form.querySelector<T>(sel)!;
  const screens = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const dots = [...form.querySelectorAll<HTMLElement>('.dots i')];
  const back = $<HTMLButtonElement>('[data-back]');
  const next = $<HTMLButtonElement>('[data-next]');
  const nextLabel = $<HTMLElement>('[data-next-label]');
  const count = $<HTMLElement>('[data-count]');
  const error = $<HTMLElement>('[data-error]');
  const actions = $<HTMLElement>('[data-actions]');
  const kbd = $<HTMLElement>('[data-kbd]');
  const detalle = $<HTMLTextAreaElement>('[name=detalle]');
  const fallbackEmail = form.dataset.email!;
  // Lista de pasos opcional fuera del formulario: se marca el actual y los completados.
  const stepper = [...(form.closest('section')?.querySelectorAll<HTMLElement>('[data-stepper-item]') ?? [])];
  let current = 0;
  let sending = false;

  const read = (): Inquiry => ({
    servicio: [...form.querySelectorAll<HTMLInputElement>('[name=servicio]:checked')].map((c) => c.value),
    detalle: detalle.value.trim(),
    nombre: $<HTMLInputElement>('[name=nombre]').value.trim(),
    email: $<HTMLInputElement>('[name=email]').value.trim(),
  });

  const grow = () => { detalle.style.height = 'auto'; detalle.style.height = `${detalle.scrollHeight}px`; };
  detalle.addEventListener('input', grow);
  detalle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
  });

  const renderSummary = () => {
    const d = read();
    const rows: [string, string, number][] = [
      ['Necesita', d.servicio.join(', '), 0],
      ['Quiere resolver', d.detalle, 1],
      ['Nombre', d.nombre, 2],
      ['Email', d.email, 3],
    ];
    const ul = $<HTMLUListElement>('[data-summary]');
    ul.replaceChildren(...rows.map(([label, value, step]) => {
      const li = document.createElement('li');
      const k = document.createElement('span'); k.textContent = label;
      const v = document.createElement('p'); v.textContent = value;
      const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = 'Editar';
      edit.addEventListener('click', () => show(step));
      li.append(k, v, edit);
      return li;
    }));
  };

  function show(n: number) {
    screens.forEach((el, k) => {
      el.classList.toggle('on', k === n);
      el.classList.toggle('out', k < n);
      el.inert = k !== n;
    });
    current = n;
    error.textContent = '';
    dots.forEach((d, k) => d.classList.toggle('on', k <= Math.min(n, QUESTIONS.length - 1)));
    stepper.forEach((el, k) => { el.classList.toggle('active', k === n); el.classList.toggle('done', k < n); });
    count.textContent = n < SUMMARY ? `${n + 1} de ${QUESTIONS.length}` : n === SUMMARY ? 'Revisá y enviá' : 'Enviado';
    back.hidden = n === 0 || n === SENT;
    actions.hidden = n === SENT;
    kbd.hidden = n === SUMMARY;
    nextLabel.textContent = n === SUMMARY ? 'Enviar consulta' : 'Siguiente';
    if (n === SUMMARY) renderSummary();

    const field = screens[n].querySelector<HTMLInputElement | HTMLTextAreaElement>('.line');
    const focusTarget = field ?? (n === SENT ? screens[n] : null);
    if (focusTarget) setTimeout(() => { focusTarget.focus({ preventScroll: true }); if (field === detalle) grow(); }, 380);
  }

  screens.forEach((el, k) => (el.inert = k !== 0));
  back.addEventListener('click', () => show(Math.max(0, current - 1)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;

    if (current < SUMMARY) {
      const msg = inquiryErrors[QUESTIONS[current]](read());
      if (msg) { error.textContent = msg; return; }
      show(current + 1);
      return;
    }

    sending = true;
    next.disabled = true;
    nextLabel.textContent = 'Enviando…';
    const d = read();
    const via = await sendInquiry(d, fallbackEmail);
    $<HTMLElement>('[data-thanks-name]').textContent = `${d.nombre.split(/[ ,]/)[0]}.`;
    $<HTMLElement>('[data-thanks-text]').textContent = via === 'api'
      ? 'Recibí tu consulta. Te respondo por email a la brevedad.'
      : `Se abrió tu correo con la consulta armada: solo falta que la envíes. Si no se abrió, escribime a ${fallbackEmail}.`;
    sending = false;
    next.disabled = false;
    show(SENT);
  });
}
