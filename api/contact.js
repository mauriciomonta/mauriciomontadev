// Recibe la consulta del sitio y la envía por email con Resend (https://resend.com).
// Variables de entorno en Vercel:
//   RESEND_API_KEY  clave de Resend
//   CONTACT_TO      casilla que recibe las consultas
//   CONTACT_FROM    remitente verificado en Resend, ej. "Web <web@mauriciomonta.dev>"
// Mientras falten, responde 503 y el sitio abre el correo del visitante como alternativa.

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return res.status(503).json({ error: 'not_configured' });

  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const servicio = Array.isArray(b.servicio) ? b.servicio.slice(0, 6).map(String) : [];
  const detalle = String(b.detalle || '').slice(0, 4000);
  const nombre = String(b.nombre || '').slice(0, 200);
  const email = String(b.email || '').slice(0, 200);
  if (!servicio.length || detalle.length < 10 || nombre.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'invalid' });
  }

  const html = `<h2>Nueva consulta desde mauriciomonta.dev</h2>
<p><b>Necesita:</b> ${esc(servicio.join(', '))}</p>
<p><b>Quiere resolver:</b><br>${esc(detalle).replace(/\n/g, '<br>')}</p>
<p><b>Nombre:</b> ${esc(nombre)}<br><b>Email:</b> ${esc(email)}</p>`;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: CONTACT_FROM, to: [CONTACT_TO], reply_to: email, subject: `Consulta web — ${nombre}`, html })
  });
  if (!r.ok) return res.status(502).json({ error: 'send_failed' });
  return res.status(200).json({ ok: true });
}
