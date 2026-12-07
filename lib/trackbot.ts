/**
 * TrackBot: asistente guiado del sitio. Responde solo con información real de lib/site.ts
 * (sin servidor ni IA externa, funciona en el hosting estático). Cada intención tiene palabras clave;
 * gana la que más coincidencias suma y, si ninguna coincide, se ofrece un asesor por WhatsApp.
 */
import { industries, modules, plans, planWhatsapp, services, site, testimonials, whatsappLink } from "./site.ts";

export type BotAction = { label: string; href: string; external?: boolean };
export type BotReply = { text: string; actions?: BotAction[]; quick?: string[] };

export const MAIN_MENU = ["Servicios", "Planes y precios", "Certificados", "Ingresar a la plataforma", "Contacto", "Hablar con un asesor"];

const wa = (label: string, text: string): BotAction => ({ label, href: whatsappLink(text), external: true });
const ASESOR = wa("Hablar con un asesor", "Hola, vengo del sitio web y quiero hablar con un asesor");

/** minúsculas, sin tildes ni signos: "¿Cuánto cuesta?" -> "cuanto cuesta" */
export const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

type Intent = { id: string; keys: string[]; reply: () => BotReply };

const service = (key: (typeof services)[number]["key"]) => services.find((s) => s.key === key)!;
const serviceReply = (key: (typeof services)[number]["key"]): BotReply => {
  const s = service(key);
  return {
    text: `${s.title}: ${s.text}${s.plan ? ` Está disponible desde el plan ${s.plan}.` : ""}`,
    actions: [{ label: "Ver el servicio", href: `/servicios/#${s.key}` }, wa("Solicitar demo", `Hola, quiero una demo de ${s.title}`)],
    quick: ["Planes y precios", "Otros servicios"],
  };
};
const moduleReply = (key: (typeof modules)[number]["key"]): BotReply => {
  const m = modules.find((x) => x.key === key)!;
  return {
    text: `${m.title} (${m.tag.toLowerCase()}): ${m.text} Es uno de nuestros módulos de software a la medida.`,
    actions: [{ label: "Ver módulos", href: "/servicios/#modulos" }, wa("Consultar por WhatsApp", `Hola, quiero información sobre ${m.title}`)],
    quick: ["Servicios", "Planes y precios"],
  };
};
const planReply = (id: string): BotReply => {
  const p = plans.find((x) => x.id === id)!;
  return {
    text: `Plan ${p.name} — ${p.subtitle}. ${p.inherits ? `${p.inherits}, más: ` : "Incluye: "}${p.features.join(", ")}.`,
    actions: [{ label: "Comparar planes", href: "/planes/" }, { label: `Cotizar plan ${p.name}`, href: planWhatsapp(p), external: true }],
    quick: plans.filter((x) => x.id !== id).map((x) => `Plan ${x.name}`),
  };
};

const INTENTS: Intent[] = [
  {
    id: "saludo",
    keys: ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "hey", "saludos", "que tal"],
    reply: () => ({ text: "¡Hola! Soy TrackBot, el asistente de SYSTEM REDGPS. ¿En qué te puedo ayudar?", quick: MAIN_MENU }),
  },
  {
    id: "menu",
    keys: ["menu", "opciones", "ayuda", "que puedes hacer", "que haces", "inicio", "empezar"],
    reply: () => ({ text: "Puedo contarte sobre nuestros servicios y planes, ayudarte con certificados o el acceso a la plataforma, y ponerte en contacto con un asesor.", quick: MAIN_MENU }),
  },
  {
    id: "servicios",
    keys: ["servicios", "servicio", "otros servicios", "que ofrecen", "soluciones", "productos", "que hacen", "que venden"],
    reply: () => ({
      text: `Ofrecemos: ${services.map((s) => s.title).join(", ")}. ¿Sobre cuál quieres saber más?`,
      actions: [{ label: "Ver todos los servicios", href: "/servicios/" }],
      quick: ["Rastreo", "Cámaras", "Combustible", "Geocercas", "Pasajeros", "Cadena de frío", "App móvil"],
    }),
  },
  { id: "rastreo", keys: ["rastreo", "gps", "ubicacion", "localizar", "donde esta", "tiempo real", "rastrear", "satelital", "historial", "rutas"], reply: () => serviceReply("rastreo") },
  { id: "flotas", keys: ["flota", "flotas", "monitoreo de flota", "conductores", "vehiculos", "camiones"], reply: () => serviceReply("flotas") },
  { id: "camaras", keys: ["camara", "camaras", "video", "videotelematica", "dashcam", "cabina", "evidencia"], reply: () => serviceReply("camaras") },
  { id: "combustible", keys: ["combustible", "gasolina", "diesel", "acpm", "consumo", "robo de combustible", "tanqueo"], reply: () => serviceReply("combustible") },
  { id: "geocercas", keys: ["geocerca", "geocercas", "alertas", "alerta", "zona", "zonas", "notificaciones"], reply: () => serviceReply("geocercas") },
  { id: "pasajeros", keys: ["pasajeros", "pasajero", "aforo", "bus", "buses", "onbus", "transporte publico"], reply: () => serviceReply("pasajeros") },
  { id: "frio", keys: ["frio", "cadena de frio", "temperatura", "refrigerado", "refrigerada", "refrigeracion", "termo"], reply: () => serviceReply("frio") },
  { id: "app", keys: ["app", "aplicacion", "movil", "celular", "android", "ios", "iphone"], reply: () => serviceReply("app") },
  { id: "pesv", keys: ["pesv", "seguridad vial", "ministerio de transporte", "normativa"], reply: () => moduleReply("pesv") },
  { id: "rndc", keys: ["rndc", "despacho de carga", "registro nacional"], reply: () => moduleReply("rndc") },
  { id: "reportes", keys: ["reportes", "reporte", "dashboard", "kpi", "informes", "estadisticas"], reply: () => moduleReply("reportes") },
  { id: "mantenimiento", keys: ["mantenimiento", "mantenimientos", "preventivo", "taller"], reply: () => moduleReply("mantenimiento") },
  { id: "api", keys: ["api", "integracion", "integraciones", "erp", "tms", "conectar"], reply: () => moduleReply("api") },
  { id: "alertas-wa", keys: ["alertas por whatsapp", "alertas whatsapp", "notificaciones whatsapp"], reply: () => moduleReply("whatsapp") },
  {
    id: "planes",
    keys: ["planes", "plan", "precio", "precios", "costo", "costos", "cuanto cuesta", "cuanto vale", "valor", "tarifa", "cotizar", "cotizacion", "mensualidad"],
    reply: () => ({
      text: `Tenemos tres planes: ${plans.map((p) => `${p.name} (${p.subtitle.toLowerCase()})`).join(", ")}. El precio depende de tu operación: un asesor te cotiza por WhatsApp sin compromiso.`,
      actions: [{ label: "Ver planes", href: "/planes/" }, wa("Cotizar por WhatsApp", "Hola, quiero cotizar un plan de rastreo GPS")],
      quick: plans.map((p) => `Plan ${p.name}`),
    }),
  },
  { id: "basico", keys: ["basico", "plan basico", "flota pequena", "pocos vehiculos"], reply: () => planReply("basico") },
  { id: "profesional", keys: ["profesional", "plan profesional", "pro", "mas popular"], reply: () => planReply("profesional") },
  { id: "corporativo", keys: ["corporativo", "plan corporativo", "grandes flotas", "empresa grande"], reply: () => planReply("corporativo") },
  {
    id: "certificados",
    keys: ["certificado", "certificados", "nit", "pdf", "descargar certificado", "constancia"],
    reply: () => ({
      text: "En la sección Certificados escribes el NIT de la empresa, ves los vehículos asociados y descargas el certificado en PDF de cada uno.",
      actions: [{ label: "Ir a Certificados", href: "/certificados/" }],
      quick: ["No aparece mi NIT", "Contacto"],
    }),
  },
  {
    id: "nit-no",
    keys: ["no aparece mi nit", "no aparece", "no encuentra", "no sale", "no funciona el certificado", "error certificado"],
    reply: () => ({
      text: "Si tu NIT no aparece, revisa que esté escrito solo con números (puedes incluir el dígito de verificación, ej: 900123456-1). Si el problema sigue, nuestro equipo te ayuda por WhatsApp.",
      actions: [wa("Pedir ayuda por WhatsApp", "Hola, no encuentro mis certificados con mi NIT")],
    }),
  },
  {
    id: "plataforma",
    keys: ["plataforma", "ingresar", "iniciar sesion", "login", "entrar", "usuario", "contrasena", "clave", "acceso", "cuenta"],
    reply: () => ({
      text: "Puedes ingresar a la plataforma de rastreo con tu usuario y contraseña. Si olvidaste tus datos de acceso, escríbenos y soporte te ayuda.",
      actions: [{ label: "Ingresar a la plataforma", href: site.platformUrl, external: true }, wa("Recuperar acceso", "Hola, necesito ayuda con mi acceso a la plataforma")],
    }),
  },
  {
    id: "contacto",
    keys: ["contacto", "contactar", "telefono", "numero", "llamar", "correo", "email", "direccion", "donde estan", "ubicados", "oficina", "girón", "giron"],
    reply: () => ({
      text: `Teléfono / WhatsApp: ${site.contact.phone}. Correo: ${site.contact.email}. Dirección: ${site.contact.address}.`,
      actions: [{ label: "Escribir por WhatsApp", href: whatsappLink(), external: true }, { label: "Llamar", href: `tel:${site.contact.phoneIntl}` }, { label: "Formulario de contacto", href: "/contacto/" }],
    }),
  },
  {
    id: "soporte",
    keys: ["soporte", "soporte tecnico", "falla", "problema", "no funciona", "no reporta", "daño", "dano", "urgente", "horario", "atencion"],
    reply: () => ({
      text: "Nuestro soporte técnico atiende 24/7. Escríbenos por WhatsApp contándonos la placa del vehículo y el problema.",
      actions: [wa("Soporte por WhatsApp", "Hola, necesito soporte técnico. Placa: "), { label: "Llamar", href: `tel:${site.contact.phoneIntl}` }],
    }),
  },
  {
    id: "asesor",
    keys: ["asesor", "hablar con un asesor", "humano", "persona", "agente", "demo", "demostracion", "contratar", "comprar", "adquirir", "instalar", "instalacion", "vendedor"],
    reply: () => ({ text: "¡Con gusto! Un asesor de SYSTEM REDGPS te atiende por WhatsApp y puede agendarte una demo gratuita.", actions: [ASESOR] }),
  },
  {
    id: "industrias",
    keys: ["industrias", "sectores", "sector", "maquinaria", "carga", "animales", "ganado"],
    reply: () => ({
      text: `Trabajamos con ${industries.map((i) => `${i.name.toLowerCase()} (${i.client})`).join(", ")}.`,
      actions: [{ label: "Ver industrias", href: "/#industrias" }],
      quick: ["Clientes", "Servicios"],
    }),
  },
  {
    id: "clientes",
    keys: ["clientes", "cliente", "testimonios", "referencias", "quien los usa", "confian"],
    reply: () => ({
      text: `Algunos de nuestros clientes: ${testimonials.map((t) => t.name).join(", ")}. Puedes leer sus testimonios en la página de inicio.`,
      actions: [{ label: "Ver testimonios", href: "/#clientes" }],
    }),
  },
  {
    id: "nosotros",
    keys: ["nosotros", "quienes son", "empresa", "quien es", "historia", "systemredgps", "system redgps", "sobre ustedes"],
    reply: () => ({
      text: `${site.legalName} es una empresa santandereana de tecnología en rastreo satelital y gestión de flotas, con soporte técnico y atención al cliente las 24 horas. NIT ${site.nit}.`,
      actions: [{ label: "Conocer más", href: "/nosotros/" }],
    }),
  },
  {
    id: "privacidad",
    keys: ["privacidad", "datos personales", "habeas data", "politica", "politicas", "tratamiento de datos"],
    reply: () => ({ text: "Nuestra Política de Protección de Datos (Ley 1581 de 2012) explica cómo tratamos tu información y cómo ejercer tus derechos.", actions: [{ label: "Ver política", href: "/politicas-de-privacidad/" }] }),
  },
  {
    id: "redes",
    keys: ["redes", "redes sociales", "instagram", "facebook", "tiktok", "linktree"],
    reply: () => ({ text: "Encuentra todas nuestras redes sociales en un solo enlace.", actions: [{ label: "Ver redes sociales", href: site.contact.social, external: true }] }),
  },
  {
    id: "gracias",
    keys: ["gracias", "muchas gracias", "perfecto", "listo", "ok", "vale", "chao", "adios", "hasta luego"],
    reply: () => ({ text: "¡Con gusto! Si necesitas algo más, aquí estaré. Que tengas un excelente día.", quick: ["Hablar con un asesor", "Servicios"] }),
  },
];

/** Puntaje: las frases de varias palabras pesan más que las sueltas; coincide por palabra completa. */
function score(text: string, keys: string[]) {
  const padded = ` ${text} `;
  return keys.reduce((acc, k) => (padded.includes(` ${normalize(k)} `) ? acc + k.split(" ").length * 2 : acc), 0);
}

const GENERIC = new Set(["menu", "servicios", "planes", "contacto"]);

function pick(input: string): Intent | null {
  const text = normalize(input);
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const s = score(text, intent.keys);
    // en empate gana la intención específica ("plan profesional") sobre la general ("planes")
    if (s > bestScore || (s > 0 && s === bestScore && best && GENERIC.has(best.id))) [best, bestScore] = [intent, s];
  }
  return best;
}

/** Identificador de la intención elegida (usado en las pruebas). */
export const intentOf = (input: string) => pick(input)?.id ?? "fallback";

export function answer(input: string): BotReply {
  if (!normalize(input)) return INTENTS[1].reply();
  const intent = pick(input);
  if (intent) return intent.reply();
  return {
    text: "Mmm, no estoy seguro de haber entendido. Puedo ayudarte con estos temas, o te paso con un asesor que responde tu pregunta.",
    actions: [wa("Preguntar a un asesor", `Hola, tengo esta pregunta: ${input.trim().slice(0, 300)}`)],
    quick: MAIN_MENU,
  };
}

export const WELCOME: BotReply = {
  text: "¡Hola! Soy TrackBot 👋, el asistente virtual de SYSTEM REDGPS. Te ayudo a encontrar lo que necesitas en el sitio. ¿Por dónde empezamos?",
  quick: MAIN_MENU,
};
