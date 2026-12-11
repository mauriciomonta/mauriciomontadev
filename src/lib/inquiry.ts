/** Consulta enviada desde el formulario de contacto. Compartido por el sitio y por api/contact.ts. */
export interface Inquiry {
  servicio: string[];
  detalle: string;
  nombre: string;
  email: string;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const inquiryErrors = {
  servicio: (d: Inquiry) => (d.servicio.length ? '' : 'Elegí al menos una opción.'),
  detalle: (d: Inquiry) => (d.detalle.length >= 10 ? '' : 'Contame un poco más, aunque sea en una línea.'),
  nombre: (d: Inquiry) => (d.nombre.length >= 2 ? '' : 'Decime tu nombre.'),
  email: (d: Inquiry) => (EMAIL_RE.test(d.email) ? '' : 'Revisá el email.'),
} satisfies Record<keyof Inquiry, (d: Inquiry) => string>;

export const isValidInquiry = (d: Inquiry) => Object.values(inquiryErrors).every((check) => !check(d));
