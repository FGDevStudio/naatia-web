export const SITE_URL = "https://www.naatia.com.mx";
export const BRAND = "Naatia";
export const INSTAGRAM = "https://www.instagram.com/naatiamx/";
export const socialLinks = [
 {name:"Instagram",href:INSTAGRAM},
 {name:"Facebook",href:"https://www.facebook.com/naatiamx"},
 {name:"TikTok",href:"https://www.tiktok.com/@naatiamx"},
 {name:"YouTube",href:"https://www.youtube.com/@naatiamx"}
];

// Use a verified public business number in international format (52 + 10 digits).
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_NAATIA_WHATSAPP || "").replace(/\D/g,"");
export const HAS_WHATSAPP = /^52\d{10}$/.test(WHATSAPP_NUMBER);
export function contactUrl(message:string){return HAS_WHATSAPP ? "https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message) : INSTAGRAM;}
export const packages = [
 {id:"start",name:"Naatia Esencial",price:2990,time:"3 a 5 días hábiles",description:"Una presencia digital profesional, lista para presentar tu negocio.",features:["1 página de hasta 5 secciones","Diseño adaptable a celulares","Botón de WhatsApp, ubicación y redes","SEO técnico básico","Dominio estándar y alojamiento básico por 12 meses","1 ronda de modificaciones"]},
 {id:"business",name:"Naatia Profesional",price:5990,time:"5 a 8 días hábiles",description:"Ideal para empresas que necesitan mostrar servicios y recibir cotizaciones.",features:["Hasta 5 páginas internas","Diseño acorde a tu identidad","Galería de servicios o proyectos","Contacto por WhatsApp y formulario cuando aplique","SEO técnico y configuración de medición","Dominio estándar y alojamiento básico por 12 meses","2 rondas de modificaciones"],featured:true},
 {id:"catalog",name:"Naatia E-commerce",price:12990,time:"10 a 20 días hábiles",description:"Una tienda en línea para recibir pedidos y vender tus productos.",features:["Catálogo inicial de hasta 20 productos","Carrito y configuración de pagos","Configuración básica de envíos","Panel de administración y capacitación","Diseño adaptable a celulares","2 rondas de modificaciones"]}
] as const;
export const maintenance = [
 {id:"care",name:"Naatia Care",price:399,features:["Alojamiento básico compatible","Monitoreo de disponibilidad","Hasta 30 minutos de cambios al mes"]},
 {id:"plus",name:"Naatia Plus",price:799,features:["Todo lo incluido en Care","Hasta 90 minutos totales de cambios al mes","Actualizaciones y respaldos cuando apliquen"]}
] as const;
export const extras = [
 ["Renovación anual básica de dominio y hosting","$1,490"],["Página adicional","$750"],["Configuración de correo corporativo","Desde $490"],["Configuración de Google Business Profile","$990"],["Landing page adicional","$1,990"],["Integración de agenda externa","Desde $1,490"],["SEO mensual","Desde $2,490"]
] as const;
export const demos = [
 {slug:"clinica-dental",name:"Clínica dental",type:"Salud",description:"Una web limpia que presenta tratamientos, equipo y vías de contacto.",palette:"dental"},
 {slug:"construccion-remodelacion",name:"Construcción y remodelación",type:"Construcción",description:"Presentación de servicios, experiencia y proyectos en un solo lugar.",palette:"build"},
 {slug:"detailing-automotriz",name:"Detailing automotriz",type:"Automotriz",description:"Un escaparate visual para paquetes de cuidado automotriz.",palette:"auto"}
] as const;
