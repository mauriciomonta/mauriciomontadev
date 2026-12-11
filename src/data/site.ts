export const site = {
  name: 'Mauricio Monta',
  role: 'IT y automatización',
  url: 'https://mauriciomonta.dev',
  email: 'hola@mauriciomonta.dev',
  city: 'Buenos Aires',
  title: 'Mauricio Monta | IT y automatización de procesos para empresas en Buenos Aires',
  description:
    'Automatización de procesos, herramientas a medida e infraestructura IT para pymes y empresas en Buenos Aires. Menos tareas manuales y una operación más ordenada. Presencial en CABA y GBA, y remoto.',
};

export const nav = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proceso', label: 'Cómo trabajo' },
  { href: '#contacto', label: 'Contacto' },
];

export const values = [
  { title: 'Sin tecnicismos', text: 'Te explico qué hago y por qué, en el idioma de tu negocio.' },
  { title: 'Todo queda a tu nombre', text: 'Las cuentas, los accesos y el código son de tu empresa, y quedan documentados.' },
  { title: 'Trato directo', text: 'Hablás conmigo, sin intermediarios ni tickets.' },
  { title: 'Presencial y remoto', text: 'Visitas en CABA y Gran Buenos Aires; el resto, a distancia.' },
];

export const services = [
  {
    title: 'Automatización de procesos',
    text: 'Las tareas repetitivas pasan a resolverse solas: menos horas en copiar y pegar, menos errores.',
    items: ['Integraciones entre tus herramientas', 'Avisos y correos automáticos', 'Bots de WhatsApp y Telegram', 'Flujos con inteligencia artificial'],
  },
  {
    title: 'Herramientas a medida',
    text: 'Cuando ninguna planilla ni app del mercado encaja, desarrollo la que tu equipo necesita.',
    items: ['CRMs y paneles internos', 'Sistemas de gestión', 'Portales para clientes', 'Sitios y aplicaciones web'],
  },
  {
    title: 'Infraestructura IT',
    text: 'Dejo ordenada la base: cuentas, accesos, correo, dominios y equipos, con todo documentado.',
    items: ['Google Workspace y correo', 'Dominios, DNS y hosting', 'Redes, wifi y equipos', 'Cámaras de seguridad'],
  },
  {
    title: 'Soporte y acompañamiento',
    text: 'Un contacto técnico fijo para el día a día, que ya conoce cómo trabaja tu empresa.',
    items: ['Soporte a usuarios', 'Mantenimiento y backups', 'Altas y bajas de accesos', 'Capacitación al equipo'],
  },
];

export type FlowIcon = 'mail' | 'user' | 'spark' | 'doc' | 'send';
export const flow: { kind: string; label: string; icon: FlowIcon }[] = [
  { kind: 'Disparador', label: 'Llega una consulta desde la web', icon: 'mail' },
  { kind: 'CRM', label: 'Se crea el contacto', icon: 'user' },
  { kind: 'IA', label: 'Se clasifica el pedido', icon: 'spark' },
  { kind: 'Documento', label: 'Se arma el presupuesto', icon: 'doc' },
  { kind: 'Aviso', label: 'Se envía y avisa al equipo', icon: 'send' },
];

export const steps = [
  { title: 'Diagnóstico', text: 'Una reunión para conocer tu operación, las herramientas que usan y dónde se pierde tiempo.' },
  { title: 'Propuesta', text: 'Te paso qué haría, en qué orden y cuánto cuesta. Arranco por lo que más tiempo ahorra.' },
  { title: 'Implementación', text: 'Entregas cortas que ya se usan, probadas con el equipo antes de dejarlas andando.' },
  { title: 'Acompañamiento', text: 'Ajustes, soporte y mejoras a medida que la empresa cambia.' },
];

export const modes = [
  { label: 'Proyecto puntual', title: 'Una automatización o herramienta', text: 'Un alcance cerrado, con precio y fecha de entrega definidos desde el principio.' },
  { label: 'Abono mensual', title: 'Tu área de IT y automatización', text: 'Soporte, mantenimiento y mejoras continuas, con visitas a la oficina y trabajo remoto.' },
];

export const contactOptions = ['Automatizar procesos', 'Herramienta a medida', 'Infraestructura IT', 'Soporte mensual', 'Todavía no lo sé'];
