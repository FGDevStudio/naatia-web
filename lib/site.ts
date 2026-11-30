// Fuente única de verdad de la oferta comercial de Naatia.
// Todos los precios están en MXN antes de IVA. El total con IVA se calcula aquí
// y nunca se escribe a mano en los componentes, textos, FAQ ni datos estructurados.

export const SITE_URL = "https://www.naatia.com.mx";
export const BRAND = "Naatia";
export const INSTAGRAM = "https://www.instagram.com/naatiamx/";
export const INSTAGRAM_HANDLE = "@naatiamx";
export const IVA_RATE = 0.16;

// Solo redes confirmadas por el propietario. Añadir otras cuando estén verificadas.
export const socialLinks = [{ name: "Instagram", href: INSTAGRAM }] as const;

// Número público de WhatsApp en formato internacional (52 + 10 dígitos).
// Se configura en Vercel/Cloudflare como NEXT_PUBLIC_NAATIA_WHATSAPP. Nunca inventarlo.
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_NAATIA_WHATSAPP || "").replace(/\D/g, "");
export const HAS_WHATSAPP = /^52\d{10}$/.test(WHATSAPP_NUMBER);
export const CONTACT_CHANNEL = HAS_WHATSAPP ? "whatsapp" : "instagram";
export const CONTACT_LABEL = HAS_WHATSAPP ? "WhatsApp" : "Instagram";
export function contactUrl(message: string) {
  return HAS_WHATSAPP ? "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message) : INSTAGRAM;
}

export function withIva(price: number) {
  return Math.round(price * (1 + IVA_RATE) * 100) / 100;
}
export function mxn(value: number, decimals = false) {
  return "$" + value.toLocaleString("es-MX", { minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: decimals ? 2 : 0 });
}

export type Package = {
  id: "esencial" | "profesional" | "ecommerce";
  name: string;
  short: string;
  price: number;
  from: boolean;
  time: string;
  payment: string;
  audience: string;
  featured: boolean;
  highlights: string[];
  includes: string[];
  excludes: string[];
};

export const packages: Package[] = [
  {
    id: "esencial",
    name: "Naatia Esencial",
    short: "Esencial",
    price: 3490,
    from: false,
    time: "3 a 5 días hábiles",
    payment: "Pago único por desarrollo",
    audience: "Para pequeños negocios que necesitan una presencia profesional en internet.",
    featured: false,
    highlights: ["Una página de hasta 5 secciones", "WhatsApp, mapa y redes sociales", "SEO técnico básico", "Una ronda de modificaciones"],
    includes: [
      "Una página web de hasta 5 secciones",
      "Diseño adaptado a tu marca con componentes reutilizables",
      "Diseño responsive para celular, tableta y computadora",
      "Botón de WhatsApp",
      "Ubicación con Google Maps o enlace equivalente",
      "Integración de redes sociales",
      "SEO técnico básico",
      "Configuración inicial de dominio y alojamiento estático compatible",
      "SSL cuando el proveedor lo permita",
      "Una ronda de modificaciones",
      "Garantía de 30 días sobre errores atribuibles al desarrollo"
    ],
    excludes: [
      "Compra o renovación del dominio",
      "Alojamiento de pago",
      "Correo empresarial",
      "Panel administrativo",
      "Base de datos",
      "Funciones avanzadas",
      "Redacción extensa",
      "Mantenimiento mensual",
      "Cambios ilimitados"
    ]
  },
  {
    id: "profesional",
    name: "Naatia Profesional",
    short: "Profesional",
    price: 5990,
    from: false,
    time: "5 a 8 días hábiles",
    payment: "Pago único por desarrollo",
    audience: "Para empresas que necesitan mostrar sus servicios y recibir solicitudes de cotización.",
    featured: true,
    highlights: ["Hasta 4 páginas", "Galería de proyectos o fotografías", "WhatsApp, formulario básico y medición", "Dos rondas de modificaciones"],
    includes: [
      "Hasta 4 páginas independientes de complejidad estándar",
      "Diseño adaptado a tu identidad comercial",
      "Presentación profesional de servicios",
      "Galería de proyectos o fotografías",
      "Integración de WhatsApp",
      "Formulario básico de contacto, cuando exista infraestructura compatible y un aviso de privacidad adecuado",
      "SEO técnico básico",
      "Google Analytics y Search Console, si nos compartes tus cuentas y se cumplen los requisitos de consentimiento",
      "Configuración inicial de dominio y alojamiento",
      "SSL cuando corresponda",
      "Dos rondas de modificaciones",
      "Garantía de 30 días sobre errores atribuibles al desarrollo"
    ],
    excludes: [
      "Compra o renovación del dominio",
      "Alojamiento de pago",
      "Suscripciones externas",
      "Sistemas administrativos personalizados",
      "Funciones complejas",
      "Bases de datos avanzadas",
      "Posicionamiento SEO garantizado",
      "Mantenimiento mensual"
    ]
  },
  {
    id: "ecommerce",
    name: "Naatia E-commerce",
    short: "E-commerce",
    price: 12990,
    from: true,
    time: "10 a 20 días hábiles",
    payment: "Pago único por implementación",
    audience: "Para vender en línea con Shopify o Tiendanube, según lo que necesite tu negocio.",
    featured: false,
    highlights: ["Tienda en Shopify o Tiendanube", "Hasta 20 productos cargados", "Pagos y envíos configurados", "Capacitación de hasta una hora"],
    includes: [
      "Implementación de tu tienda en Shopify o Tiendanube",
      "Personalización de una plantilla compatible",
      "Carga inicial de hasta 20 productos sencillos con la información que nos compartas",
      "Catálogo y carrito de compras",
      "Configuración de un proveedor de pagos compatible",
      "Configuración básica de envíos",
      "Productos e inventario con las funciones de la plataforma",
      "Diseño responsive",
      "Capacitación de hasta una hora",
      "Dos rondas de modificaciones",
      "Garantía de 30 días sobre errores de implementación"
    ],
    excludes: [
      "Suscripción mensual de Shopify o Tiendanube",
      "Dominio",
      "Temas premium",
      "Aplicaciones de pago",
      "Comisiones de procesamiento de pagos",
      "Costos de envío",
      "Comercio electrónico desarrollado desde cero",
      "Sistemas ERP e integraciones avanzadas",
      "Panel administrativo personalizado",
      "Fotografía de productos",
      "Mantenimiento especializado"
    ]
  }
];

export const LOWEST_PRICE = Math.min(...packages.map((p) => p.price));

// Comparativa visible: lo que cambia entre paquetes, sin depender de la FAQ.
export const comparison: { label: string; values: [string, string, string] }[] = [
  { label: "Alcance", values: ["1 página, hasta 5 secciones", "Hasta 4 páginas", "Tienda en Shopify o Tiendanube"] },
  { label: "Entrega estimada", values: ["3 a 5 días hábiles", "5 a 8 días hábiles", "10 a 20 días hábiles"] },
  { label: "Contacto", values: ["Botón de WhatsApp", "WhatsApp y formulario básico*", "Catálogo, carrito y pagos"] },
  { label: "Medición", values: ["SEO técnico básico", "SEO básico, Analytics y Search Console*", "Funciones de la plataforma"] },
  { label: "Rondas de cambios", values: ["Una", "Dos", "Dos"] },
  { label: "Garantía", values: ["30 días", "30 días", "30 días"] }
];

export const maintenance = [
  {
    id: "care",
    name: "Naatia Care",
    price: 399,
    features: ["Supervisión básica de disponibilidad", "Hasta 30 minutos de modificaciones al mes", "Soporte técnico en horario laboral", "Revisión básica del sitio"]
  },
  {
    id: "plus",
    name: "Naatia Plus",
    price: 799,
    features: ["Todo lo incluido en Care", "Hasta 90 minutos de modificaciones al mes", "Soporte prioritario en horario laboral", "Actualizaciones y respaldos cuando corresponda"]
  }
] as const;

export const maintenanceTerms = [
  "Es opcional: tu página sigue siendo tuya sin mantenimiento",
  "Los minutos no se acumulan de un mes a otro",
  "No incluye cambios ilimitados, nuevas funciones ni atención 24/7",
  "No incluye dominios, alojamiento de pago, licencias ni suscripciones externas",
  "El mantenimiento de tiendas y aplicaciones se cotiza por separado"
];

export const extras: [string, number][] = [
  ["Página adicional sencilla", 750],
  ["Landing page adicional", 2490],
  ["Configuración de correo empresarial", 490],
  ["Configuración de Google Business Profile", 990],
  ["Integración de agenda externa", 1490],
  ["Carga de 20 productos sencillos adicionales", 990],
  ["Redacción básica por página", 490],
  ["Administración anual de dominio y alojamiento", 690],
  ["Modificaciones adicionales, por hora", 450],
  ["SEO mensual básico, por mes", 2490]
];

export const DOMAIN_REFERENCE = "entre $250 y $450 MXN al año";

export const faqs: [string, string][] = [
  ["¿Cuánto cuesta una página web?", `Naatia Esencial cuesta ${mxn(3490)} + IVA (${mxn(withIva(3490), true)} en total) y Naatia Profesional ${mxn(5990)} + IVA (${mxn(withIva(5990), true)}). Una tienda con Naatia E-commerce empieza en ${mxn(12990)} + IVA (desde ${mxn(withIva(12990), true)}). Es un pago único por el desarrollo; dominio, alojamiento de pago y servicios externos se pagan aparte.`],
  ["¿Cuánto tarda el desarrollo?", "Esencial: 3 a 5 días hábiles. Profesional: 5 a 8. E-commerce: 10 a 20. El plazo empieza cuando recibimos el anticipo, la información completa, los textos, el logotipo si existe, las fotografías, los accesos necesarios y la confirmación del alcance."],
  ["¿Qué incluye cada paquete?", "Esencial es una página de hasta 5 secciones con WhatsApp, ubicación y redes. Profesional suma hasta 4 páginas, galería, formulario básico cuando sea posible y medición. E-commerce es una tienda en Shopify o Tiendanube con hasta 20 productos cargados. El detalle completo está en la sección de precios."],
  ["¿Cómo funcionan los pagos?", "Pagas un 60% de anticipo para comenzar y el 40% restante después de aprobar el proyecto y antes de su publicación definitiva. Antes de liquidar puedes revisar una versión de demostración."],
  ["¿Quién compra el dominio?", `Tú. El dominio se paga por separado y queda a tu nombre. Nosotros hacemos la configuración técnica inicial y podemos orientarte para comprarlo. Como referencia, un .com o .com.mx suele costar ${DOMAIN_REFERENCE} según proveedor y disponibilidad; no podemos garantizar ese precio.`],
  ["¿Cuánto cuesta el alojamiento?", "Para páginas informativas usamos alojamiento estático compatible con uso comercial, de preferencia Cloudflare Pages. Si tu proyecto cabe en un plan gratuito compatible, no pagas suscripción de alojamiento al inicio. Cualquier infraestructura de pago, correo, base de datos o consumo adicional se aprueba y la pagas tú. Las tiendas usan el alojamiento de su plataforma."],
  ["¿Y si ya tengo dominio?", "Usamos el tuyo siempre que sea compatible. Solo necesitamos acceso para configurarlo."],
  ["¿Cómo funcionan las modificaciones?", "Cada ronda es una lista consolidada de ajustes dentro del alcance acordado. Esencial incluye una ronda; Profesional y E-commerce, dos. Cambios estructurales, páginas nuevas o funciones adicionales se cotizan aparte; las modificaciones adicionales cuestan $450 + IVA por hora."],
  ["¿Quién es dueño de la página?", "Tú eres propietario de tu dominio y de tus cuentas de infraestructura. Al liquidar el proyecto recibes los accesos y entregables acordados. Bibliotecas, temas y servicios externos conservan sus propias licencias."],
  ["¿Qué cubre la garantía?", "Durante 30 días corregimos errores atribuibles al desarrollo original. No cubre cambios de opinión, funciones nuevas ni problemas causados por terceros."],
  ["¿Necesito contratar mantenimiento?", "No. Care ($399 + IVA al mes) y Plus ($799 + IVA al mes) son opcionales y puedes conservar tu página sin contratarlos."],
  ["¿Cómo funcionan Shopify y Tiendanube?", "Son plataformas de comercio en línea con suscripción mensual que pagas directamente a ellas. Incluyen el alojamiento de la tienda y la administración de productos e inventario. Elegimos la plataforma según tus necesidades; temas premium, aplicaciones de pago y comisiones van por tu cuenta."],
  ["¿Atienden en todo México?", "Sí. Trabajamos en línea con negocios de cualquier estado de la república."]
];

export const processStages = [
  { title: "Conversación", steps: ["Nos escribes por WhatsApp o Instagram", "Definimos lo que necesita tu negocio"] },
  { title: "Cotización y anticipo", steps: ["Te enviamos la cotización con el alcance", "Pagas el 60% de anticipo"] },
  { title: "Desarrollo y revisión", steps: ["Diseñamos y desarrollamos tu sitio", "Revisas una vista previa y pides tus ajustes"] },
  { title: "Liquidación y publicación", steps: ["Apruebas y liquidas el 40%", "Publicamos y te entregamos los accesos"] }
];

export type Demo = {
  slug: string;
  sector: string;
  name: string;
  blurb: string;
  package: Package["id"];
};

// Todas son demostraciones ficticias: nombres, datos y contenidos inventados para mostrar estilos.
export const demos: Demo[] = [
  { slug: "clinica-dental", sector: "Clínica dental", name: "Clínica Alba", blurb: "Luminosa y serena: tratamientos, equipo, horarios y ubicación.", package: "profesional" },
  { slug: "constructora", sector: "Constructora", name: "Pilar Obra", blurb: "Arquitectónica y sólida: servicios, obras de ejemplo y empresa.", package: "profesional" },
  { slug: "despacho-contable", sector: "Despacho contable", name: "Ríos Vega Contadores", blurb: "Corporativa y clara: servicios fiscales y cómo trabajan.", package: "esencial" },
  { slug: "inmobiliaria", sector: "Inmobiliaria", name: "Casa Solar", blurb: "Editorial y cálida: propiedades de ejemplo y servicios.", package: "profesional" },
  { slug: "taller-automotriz", sector: "Taller automotriz", name: "Torque", blurb: "Enérgica y directa: paquetes de servicio y trabajos.", package: "esencial" },
  { slug: "restaurante", sector: "Restaurante", name: "Comal", blurb: "Con sabor propio: menú por categorías, galería y el lugar.", package: "profesional" }
];

// Créditos de fotografías (Wikimedia Commons). CC BY y CC BY-SA exigen atribución.
export const photos = {
  stethoscope: { src: "/photos/the-stethoscope-peru-1920.webp", w: 1600, h: 1066, credit: "Alex Proimos", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:The_Stethoscope,_Peru.jpg" },
  corridor: { src: "/photos/krankenhaus-002-2015-03-24-1920.webp", w: 1600, h: 1344, credit: "Friedrich Haag", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Krankenhaus_002_2015_03_24.jpg" },
  workersMexico: { src: "/photos/construction-workers-in-mexico-1920.webp", w: 1600, h: 870, credit: "Tomascastelazo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Construction_workers_in_Mexico.jpg" },
  formwork: { src: "/photos/zimmermann-nagelt-verschalung-20160531-rm-110839-1920.webp", w: 1600, h: 1200, credit: "Reinhold Möller", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zimmermann_nagelt_Verschalung-20160531-RM-110839.jpg" },
  stairwell: { src: "/photos/crest-kitchenette-motel-stairwell-1920.webp", w: 1600, h: 2294, credit: "Sarah Clark", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Crest_kitchenette_motel_stairwell.jpg" },
  concreteStairs: { src: "/photos/staircase-of-the-bgk-building-26620981474-1920.webp", w: 1600, h: 900, credit: "Bart Lumber", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Staircase_of_the_BGK_Building_(26620981474).jpg" },
  calculator: { src: "/photos/texas-instruments-longines-symphonette-calculator-1st-versio-1920.webp", w: 1600, h: 1529, credit: "Mister rf", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Texas_Instruments_Longines_Symphonette_Calculator_1st_version.jpg" },
  office: { src: "/photos/munster-lvm-burogebaude-2013-5149-51-1920.webp", w: 1600, h: 1066, credit: "Dietmar Rabich", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_LVM,_B%C3%BCrogeb%C3%A4ude_--_2013_--_5149-51.jpg" },
  notebook: { src: "/photos/writing-in-a-notebook-with-a-feather-pen-while-enjoying-coff-1920.webp", w: 1600, h: 1068, credit: "Shixart1985", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Writing_in_a_notebook_with_a_feather_pen_while_enjoying_coffee_at_a_desk_surrounded_by_flowers.jpg" },
  townhouse: { src: "/photos/342-east-church-street-frederick-md1-1920.webp", w: 1600, h: 1581, credit: "Acroterion", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:342_East_Church_Street_Frederick_MD1.jpg" },
  glassFacade: { src: "/photos/fragment-of-160-front-street-west-toronto-1920.webp", w: 1600, h: 1066, credit: "Maksim Sokolov", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Fragment_of_160_Front_Street_West,_Toronto.jpg" },
  bedroom: { src: "/photos/croix-villa-cavrois-chambre-parents-fused-1920.webp", w: 1600, h: 1076, credit: "Velvet", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Croix_villa_cavrois_chambre_parents_fused.jpg" },
  lounge: { src: "/photos/lobby-lounge-of-amantaka-suite-amantaka-luxury-resort-hotel--1920.webp", w: 1600, h: 1066, credit: "Basile Morin", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg" },
  workbench: { src: "/photos/railway-workshop-museum-exhibition-in-ljubljana-slovenia-1920.webp", w: 1600, h: 1168, credit: "Petar Milošević", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Railway_workshop_museum_exhibition_in_Ljubljana,_Slovenia.jpg" },
  tools: { src: "/photos/diy-means-choosing-the-right-tool-for-the-purpose-a-watchmak-1920.webp", w: 1600, h: 1066, credit: "Franz van Duns", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:DIY_means_choosing_the_right_tool_for_the_purpose_-_a_watchmaker%27s_nightmare.jpg" },
  moped: { src: "/photos/bike-repair-is-taking-place-in-a-workshop-with-focus-on-fixi-1920.webp", w: 1600, h: 1064, credit: "Shixart1985", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Bike_repair_is_taking_place_in_a_workshop_with_focus_on_fixing_handlebars_and_adjusting_components.jpg" },
  chillies: { src: "/photos/dried-chillies-2-1920.webp", w: 1600, h: 1066, credit: "Richard Mortel", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Dried_chillies_2.jpg" },
  dough: { src: "/photos/kneading-chapati-dough-04-1920.webp", w: 1600, h: 1203, credit: "Ssemmanda will", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kneading_Chapati_Dough_04.jpg" },
  diningRoom: { src: "/photos/restaurant-in-place-d-youville-quebec-city-1920.webp", w: 1600, h: 1084, credit: "Wilfredor", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Restaurant_in_Place_D%27Youville,_Quebec_City.jpg" },
  table: { src: "/photos/white-tablecloth-on-restaurant-table-at-amantaka-luxury-reso-1920.webp", w: 1600, h: 1600, credit: "Basile Morin", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:White_tablecloth_on_restaurant_table_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg" }
} as const;
export type PhotoKey = keyof typeof photos;
