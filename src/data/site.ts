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

export const faqs = [
  {
    q: '¿Qué procesos de una empresa se pueden automatizar?',
    a: 'Casi cualquier tarea que se repite y sigue reglas claras: cargar datos de un sistema a otro, responder consultas frecuentes, generar presupuestos o reportes, enviar recordatorios y avisos, o mover información entre planillas, correo, CRM y WhatsApp.',
  },
  {
    q: '¿Necesito tener un área de sistemas para trabajar con vos?',
    a: 'No. Trabajo justamente con empresas que no tienen un equipo técnico propio. Me ocupo de la parte técnica y te explico cada decisión en términos de negocio.',
  },
  {
    q: '¿Qué herramientas usás?',
    a: 'Parto de las que tu empresa ya usa, como Google Workspace, planillas, WhatsApp o tu CRM, y las conecto entre sí. Cuando ninguna resuelve el problema, desarrollo una herramienta a medida.',
  },
  {
    q: '¿Cómo se cobra el trabajo?',
    a: 'De dos formas: un proyecto puntual con alcance, precio y fecha definidos desde el principio, o un abono mensual que cubre soporte, mantenimiento y mejoras continuas. El precio se define después de entender qué necesitás.',
  },
  {
    q: '¿Trabajás solo en Buenos Aires?',
    a: 'Hago visitas presenciales en CABA y Gran Buenos Aires. Con empresas del resto del país trabajo de forma remota.',
  },
  {
    q: '¿Lo que se desarrolla queda a nombre de mi empresa?',
    a: 'Sí. Las cuentas, los accesos y el código quedan a nombre de tu empresa y documentados, para que no dependas de nadie.',
  },
];
