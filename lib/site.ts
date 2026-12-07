/**
 * Contenido del sitio (textos, servicios, planes, testimonios, contacto y política de datos).
 * Editar aquí actualiza todo el sitio.
 */

const env = (v: string | undefined) => (v ?? "").trim();

/** Prefijo de ruta (p. ej. "/SYSTEMREDGPS" en GitHub Pages; vacío en el dominio propio). */
export const asset = (path: string) => `${env(process.env.NEXT_PUBLIC_BASE_PATH)}${path}`;

export const site = {
  name: "SYSTEM REDGPS",
  legalName: "SYSTEM REDGPS S.A.S",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) || "https://systemred.com.co",
  tagline: "Tecnología e Innovación para un mundo en movimiento",
  description:
    "Empresa colombiana de tecnología en rastreo satelital y gestión de flotas. Soluciones corporativas para toda escala de operación.",
  nit: "901659063",
  platformUrl: env(process.env.NEXT_PUBLIC_PLATFORM_URL) || "https://users.sysgpslocation.com/login",
  formEndpoint: env(process.env.NEXT_PUBLIC_FORM_ENDPOINT),
  certApiUrl: env(process.env.NEXT_PUBLIC_CERT_API_URL) || "https://api.systemred.com.co/api",
  contact: {
    email: "gsystemred@gmail.com",
    phone: "3164457398",
    phoneIntl: "+573164457398",
    whatsapp: "573164457398",
    address: "Calle 68B # 24A-03 torre 3, Girón, Santander",
    coords: "7°04'16.8\"N 73°10'08.9\"W",
    social: "https://linktr.ee/systemredgps",
  },
  credits: "Desarrollado por Rokgen y Solusystem",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros/", label: "Nosotros" },
  { href: "/servicios/", label: "Servicios" },
  { href: "/certificados/", label: "Certificados" },
  { href: "/planes/", label: "Planes" },
  { href: "/politicas-de-privacidad/", label: "Políticas" },
  { href: "/contacto/", label: "Contacto" },
] as const;

/** Menú principal (estructura tipo plataforma: Soluciones / Industrias con desplegable). */
export const mainNav = [
  { label: "Soluciones", href: "/servicios/", menu: "soluciones" },
  { label: "Industrias", href: "/#industrias", menu: "industrias" },
  { label: "Planes", href: "/planes/" },
  { label: "Clientes", href: "/#clientes" },
  { label: "Nosotros", href: "/nosotros/" },
  { label: "Contacto", href: "/contacto/" },
] as const;

export const hero = {
  eyebrow: "Rastreo satelital · Colombia y Latinoamérica",
  titleLead: "Control total de tu flota en",
  titleAccent: "tiempo real",
  text: "Tecnología GPS de nivel corporativo. Monitoreo, videotelemática, control de combustible y cumplimiento PESV — todo en una sola plataforma.",
  primary: { label: "Solicitar demo gratuita", href: whatsappLink() },
  secondary: { label: "Ver nuestros planes", href: "/planes/" },
};

export const stats = [
  { value: 24, suffix: "/7", label: "Horas de monitoreo" },
  { value: 99.9, suffix: "%", decimals: 1, label: "Disponibilidad garantizada" },
  { value: 500, suffix: "+", label: "Activos rastreados" },
  { value: 7, suffix: "/7", label: "Soporte técnico" },
] as const;

export type ServiceKey =
  | "rastreo"
  | "flotas"
  | "camaras"
  | "combustible"
  | "geocercas"
  | "pasajeros"
  | "frio"
  | "app";

/** plan: primer plan que lo incluye (derivado de las listas de cada plan). Fotos: Unsplash License. */
export const services: { key: ServiceKey; title: string; text: string; image: string; plan?: string }[] = [
  { key: "rastreo", title: "Rastreo vehicular en tiempo real", text: "Localiza cada activo al instante con precisión satelital. Histórico completo de rutas y eventos.", image: asset("/images/fotos/rastreo.webp"), plan: "Básico" },
  { key: "flotas", title: "Monitoreo de flotas", text: "Panel centralizado para gestionar toda tu flota, conductores, rutas y rendimiento operativo.", image: asset("/images/fotos/flotas.webp") },
  { key: "camaras", title: "Cámaras y videotelemática", text: "Vigilancia de cabina y exterior en tiempo real. Evidencias de video para gestión de incidentes.", image: asset("/images/fotos/camaras.webp"), plan: "Profesional" },
  { key: "combustible", title: "Control de combustible", text: "Detecta consumos anómalos, evita robos y optimiza costos operativos con datos reales.", image: asset("/images/fotos/combustible.webp"), plan: "Profesional" },
  { key: "geocercas", title: "Geocercas y alertas", text: "Define zonas virtuales y recibe notificaciones automáticas ante entradas, salidas o eventos críticos.", image: asset("/images/fotos/geocercas.webp"), plan: "Básico" },
  { key: "pasajeros", title: "Contadores de pasajeros", text: "Registro automático de aforo por unidad. Ideal para transporte público y servicios de movilidad.", image: asset("/images/fotos/pasajeros.webp"), plan: "Corporativo" },
  { key: "frio", title: "Monitoreo cadena de frío", text: "Control de temperatura en tiempo real con alertas y certificados de trazabilidad para carga refrigerada.", image: asset("/images/fotos/frio.webp"), plan: "Corporativo" },
  { key: "app", title: "App móvil", text: "Accede a toda la información de tu flota desde iOS o Android, en cualquier lugar y momento.", image: asset("/images/app-movil.webp"), plan: "Básico" },
];

/** Pestañas de la vitrina de plataforma en la portada. */
export const platformTabs: { key: ServiceKey; label: string }[] = [
  { key: "rastreo", label: "Rastreo" },
  { key: "camaras", label: "Videotelemática" },
  { key: "combustible", label: "Combustible" },
  { key: "geocercas", label: "Geocercas y alertas" },
  { key: "app", label: "App móvil" },
];

/** Industrias: sectores y servicios tomados de los testimonios reales de clientes. */
export const industries: { key: string; name: string; client: string; image: string; pos?: string; tags: string[] }[] = [
  { key: "carga-seca", name: "Carga seca", client: "Colaves", image: asset("/images/fotos/cargaseca.webp"), tags: ["Rastreo en tiempo real", "Control de flota"] },
  { key: "carga-refrigerada", name: "Carga refrigerada", client: "FARES", image: asset("/images/fotos/frio.webp"), tags: ["Rastreo vehicular", "Cadena de frío"] },
  { key: "transporte-publico", name: "Transporte público", client: "Cootragas · Sol Caribe", image: asset("/images/fotos/bus.webp"), tags: ["Módulo de pasajeros OnBus", "Control de rutas"] },
  { key: "maquinaria-amarilla", name: "Maquinaria amarilla", client: "MANSEL", image: asset("/images/fotos/maquinaria.webp"), pos: "50% 100%", tags: ["GPS", "Sensores de temperatura"] },
  { key: "transporte-animal", name: "Transporte de animales", client: "Trans Moralar", image: asset("/images/fotos/animal.webp"), tags: ["Seguimiento en tiempo real", "Seguridad en cada operación"] },
];

export type ModuleKey = "pesv" | "reportes" | "rndc" | "mantenimiento" | "whatsapp" | "api";

export const modules: { key: ModuleKey; title: string; text: string; tag: string }[] = [
  { key: "pesv", title: "Plan Estratégico de Seguridad Vial (PESV)", text: "Reportes y evidencias para cumplir con la normativa del Ministerio de Transporte de Colombia.", tag: "Cumplimiento normativo" },
  { key: "reportes", title: "Reportes gerenciales avanzados", text: "Dashboards con KPIs de operación, eficiencia y seguridad para decisiones estratégicas.", tag: "Analítica operativa" },
  { key: "rndc", title: "Integración RNDC", text: "Envío automático de telemetría al Registro Nacional de Despacho de Carga.", tag: "Transporte de carga" },
  { key: "mantenimiento", title: "Gestión de mantenimiento", text: "Programa y controla los mantenimientos preventivos con alertas automáticas de la flota.", tag: "Mantenimiento predictivo" },
  { key: "whatsapp", title: "Alertas por WhatsApp", text: "Notificaciones en tiempo real directamente en WhatsApp del administrador de flota.", tag: "Comunicación directa" },
  { key: "api", title: "API abierta e integraciones", text: "Conecta nuestra plataforma con tus sistemas ERP, TMS o cualquier herramienta empresarial.", tag: "Interoperabilidad" },
];

export const modulesIntro = {
  eyebrow: "Plataforma y herramientas",
  title: "Módulos de software a la medida",
  text: "Desarrollamos y adaptamos cada módulo según las necesidades específicas de tu operación.",
};

export type AdvantageKey = "soporte" | "personalizacion" | "normativa" | "desarrollo";

export const advantagesIntro = {
  eyebrow: "Nuestras ventajas",
  title: "¿Por qué System RedGPS?",
  text: "Somos pequeños en tamaño, enormes en capacidad. Competimos con las mejores compañías del sector GPS en Colombia.",
};

export const advantages: { key: AdvantageKey; title: string }[] = [
  { key: "soporte", title: "Soporte técnico continuo" },
  { key: "personalizacion", title: "Personalización total" },
  { key: "normativa", title: "Expertos en normativa colombiana" },
  { key: "desarrollo", title: "Desarrollo propio" },
];

export type Plan = {
  id: string;
  name: string;
  subtitle: string;
  note?: string;
  badge?: string;
  features: string[];
  inherits?: string;
};

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Básico",
    subtitle: "Ideal para flotas pequeñas",
    note: "Consultar precio",
    features: ["Rastreo en tiempo real", "Historial de rutas", "App móvil", "Geocercas básicas", "Soporte por correo"],
  },
  {
    id: "profesional",
    name: "Profesional",
    subtitle: "Para flotas medianas y empresas en crecimiento",
    badge: "Más popular",
    inherits: "Incluye el plan Básico",
    features: ["Cámaras y videotelemática", "Control de combustible", "Alertas WhatsApp", "Reportes PESV", "Soporte 24/7"],
  },
  {
    id: "corporativo",
    name: "Corporativo",
    subtitle: "Grandes flotas · Solución a medida",
    inherits: "Todo lo del plan Profesional",
    features: ["Módulos personalizados", "API e integración ERP", "Cadena de frío", "Contadores de pasajeros", "Gerente de cuenta dedicado"],
  },
];

export const planWhatsapp = (plan: Plan) =>
  whatsappLink(`Hola quiero información sobre el plan ${plan.name.toLowerCase()}`);

export const testimonials = [
  { name: "MANSEL", sector: "Maquinaria Amarilla", logo: asset("/images/clientes/mansel.webp"), quote: "Estamos muy satisfechos con el servicio de System Red GPS. Gracias a los GPS y sensores de temperatura hemos mejorado el control y monitoreo de nuestra maquinaria. Excelente atención y soporte técnico." },
  { name: "FARES", sector: "Carga Refrigerada", logo: asset("/images/clientes/fares.webp"), quote: "Desde que implementamos el sistema de rastreo vehicular de System Red GPS, tenemos un mayor control y monitoreo de nuestros camiones de refrigeración. Excelente servicio, precisión y soporte técnico." },
  { name: "Colaves", sector: "Carga Seca", logo: asset("/images/clientes/colaves.webp"), quote: "Con el servicio de GPS de System Red GPS hemos logrado un mejor control y seguimiento de nuestra flota de carga seca. Hoy tenemos más seguridad, monitoreo en tiempo real y una operación mucho más eficiente." },
  { name: "Cootragas", sector: "Transporte Público", logo: asset("/images/clientes/cootragas.webp"), quote: "Gracias al módulo de pasajeros OnBus de System Red GPS hemos optimizado el control y monitoreo de nuestras rutas. La plataforma es ágil, confiable y nos ha permitido mejorar la operación y el servicio a nuestros usuarios." },
  { name: "Trans Moralar", sector: "Transporte Animal", logo: asset("/images/clientes/trans-moralar.webp"), quote: "Desde que implementamos el servicio de GPS de System Red GPS, tenemos un mayor control y monitoreo de nuestros vehículos de transporte de animales. Excelente atención, seguimiento en tiempo real y mayor seguridad en cada operación." },
  { name: "Transporte Sol Caribe", sector: "Transporte", logo: asset("/images/clientes/sol-caribe.webp"), quote: "Con las soluciones de GPS, control de rutas y OnBus de System Red GPS, hemos mejorado el monitoreo y la gestión de nuestra operación diaria. Hoy contamos con mayor control, seguridad y eficiencia en cada recorrido." },
];

export const about = {
  title: "SYSTEM REDGPS es una empresa santandereana",
  text: "En crecimiento que se especializa en la distribución y asesoría de soluciones de rastreo GPS en Colombia. Proporciona dispositivos y sistemas avanzados de seguimiento en tiempo real para optimizar rutas, mejorar la eficiencia operativa y garantizar la seguridad de vehículos, activos y conductores, respaldados por un equipo profesional que ofrece soporte técnico y atención al cliente las 24 horas.",
};

export const mobileApp = {
  title: "Controla y gestiona tu flota desde un dispositivo móvil",
  text: "Consulta el panel de activos, conoce su ubicación en el mapa, envía comandos, visualiza los lugares y los recorridos con todas sus paradas y eventos, configura geocercas, recibe alertas y mucho más, todo desde cualquier lugar y en cualquier momento.",
};

export const contactIntro = {
  eyebrow: "Formulario de contacto",
  title: "¿Tienes dudas o solicitudes?",
  text: "Nuestro equipo está disponible para ayudarte. Escríbenos y recibirás una respuesta en el menor tiempo posible.",
};

export const fleetSizes = ["1-5 vehículos", "6-20 vehículos", "21-50 vehículos", "Más de 50 vehículos"];

/** Política de Protección de Datos (Habeas Data) — texto íntegro de la página "Politicas de privacidad". */
export const privacy = {
  title: "Política de Protección de Datos",
  subtitle: "SYSTEM REDGPS S.A.S – Habeas Data",
  sections: [
    { title: "Generalidades", body: ["Esta política establece los lineamientos para el tratamiento de datos personales en cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013, garantizando el derecho de Habeas Data."] },
    { title: "Responsable del Tratamiento", lines: ["SYSTEM REDGPS S.A.S", "NIT: 901659063", "Dirección: Calle 68B # 24A-03 torre 3, Girón, Santander", "Tel / WhatsApp: 3164457398", "Email: gsystemred@gmail.com"] },
    { title: "Marco Legal", list: ["Constitución Política de Colombia (Art. 15)", "Ley 1266 de 2008", "Ley 1581 de 2012", "Decreto 1377 de 2013"] },
    { title: "Principios", list: ["Legalidad", "Finalidad", "Libertad", "Veracidad", "Transparencia", "Seguridad", "Confidencialidad"] },
    { title: "Finalidad del Tratamiento", body: ["Los datos personales serán utilizados para:"], list: ["Gestión comercial y contractual", "Contacto con clientes, proveedores y empleados", "Procesos administrativos y legales", "Análisis estadísticos y financieros"] },
    { title: "Derechos del Titular", list: ["Conocer, actualizar y rectificar datos", "Solicitar prueba de autorización", "Revocar autorización", "Solicitar eliminación de datos", "Acceder gratuitamente a la información"] },
    { title: "Atención de Solicitudes", body: ["Puedes ejercer tus derechos mediante:"], list: ["Email: gsystemred@gmail.com", "Dirección: Calle 68B # 24A-03 torre 3, Girón, Santander"], footer: "Tiempo de respuesta: 10 a 15 días hábiles" },
    { title: "Seguridad de la Información", body: ["La empresa adopta medidas técnicas, humanas y administrativas para proteger los datos personales contra acceso no autorizado, pérdida o uso indebido."] },
  ] as { title: string; body?: string[]; lines?: string[]; list?: string[]; footer?: string }[],
};
