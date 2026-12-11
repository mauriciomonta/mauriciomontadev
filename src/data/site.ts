export const site = {
  name: 'Mauricio Monta',
  role: 'IT y automatización',
  url: 'https://mauriciomonta.dev',
  email: 'hola@mauriciomonta.dev',
  city: 'Buenos Aires',
  title: 'Automatización de procesos y soporte IT para pymes | Mauricio Monta',
  description:
    'Automatizo procesos, desarrollo software a medida y doy soporte IT a pymes y empresas de Buenos Aires. Menos tareas manuales, más orden. Presencial y remoto.',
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
  { title: 'Presencial y remoto', text: 'Soporte IT presencial en CABA y Gran Buenos Aires; remoto para el resto del país.' },
];

export const services = [
  {
    title: 'Automatización de procesos',
    text: 'Las tareas repetitivas de tu empresa pasan a resolverse solas: menos horas de carga manual y menos errores.',
    items: ['Integraciones entre sistemas y apps', 'Correos, avisos y reportes automáticos', 'Bots de WhatsApp para atención y ventas', 'Automatizaciones con inteligencia artificial'],
  },
  {
    title: 'Desarrollo de software a medida',
    text: 'Cuando ninguna planilla ni app del mercado encaja, desarrollo el sistema que tu equipo necesita.',
    items: ['CRM y paneles internos', 'Sistemas de gestión a medida', 'Portales para clientes', 'Sitios y aplicaciones web'],
  },
  {
    title: 'Infraestructura IT y redes',
    text: 'Dejo ordenada la base tecnológica: cuentas, accesos, correo corporativo, dominios y equipos, con todo documentado.',
    items: ['Google Workspace y correo corporativo', 'Dominios, DNS y hosting', 'Redes, wifi y equipos', 'Instalación de cámaras de seguridad'],
  },
  {
    title: 'Soporte IT para empresas',
    text: 'Soporte técnico informático con un contacto fijo, que ya conoce cómo trabaja tu empresa.',
    items: ['Soporte técnico a usuarios', 'Mantenimiento y backups', 'Altas y bajas de accesos', 'Capacitación al equipo'],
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
  { label: 'Abono mensual', title: 'Tu área de sistemas tercerizada', text: 'Soporte IT, mantenimiento y mejoras continuas, con visitas a la oficina y trabajo remoto.' },
];

export const contactOptions = ['Automatizar procesos', 'Herramienta a medida', 'Infraestructura IT', 'Soporte mensual', 'Todavía no lo sé'];

export const faqs = [
  {
    q: '¿Qué procesos de una empresa se pueden automatizar?',
    a: 'Casi cualquier tarea que se repite y sigue reglas claras: cargar datos de un sistema a otro, responder consultas frecuentes, generar presupuestos o reportes, enviar recordatorios y avisos, o mover información entre planillas, correo, CRM y WhatsApp.',
  },
  {
    q: '¿Necesito tener un área de sistemas para trabajar con vos?',
    a: 'No. Trabajo justamente con pymes que no tienen un equipo técnico propio: funciono como su área de sistemas tercerizada, me ocupo de la parte técnica y explico cada decisión en términos de negocio.',
  },
  {
    q: '¿Qué herramientas usás?',
    a: 'Parto de las que tu empresa ya usa, como Google Workspace, planillas, WhatsApp o tu CRM, y las conecto entre sí. Cuando ninguna resuelve el problema, desarrollo una herramienta a medida.',
  },
  {
    q: '¿Cuánto cuesta automatizar procesos o tener soporte IT?',
    a: 'Depende del alcance, y se cobra de dos formas: un proyecto puntual con alcance, precio y fecha definidos desde el principio, o un abono mensual que cubre soporte, mantenimiento y mejoras continuas. El precio se define después de entender qué necesitás.',
  },
  {
    q: '¿Das soporte IT presencial en Buenos Aires?',
    a: 'Sí. Hago visitas presenciales en CABA y Gran Buenos Aires. Con empresas del resto del país trabajo de forma remota.',
  },
  {
    q: '¿Lo que se desarrolla queda a nombre de mi empresa?',
    a: 'Sí. Las cuentas, los accesos y el código quedan a nombre de tu empresa y documentados, para que no dependas de nadie.',
  },
];
