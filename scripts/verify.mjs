// Verificación de la exportación estática (out/): enlaces internos, precios oficiales,
// avisos de demostración, contacto y datos estructurados. Uso: npm run build && npm run verify
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const fails = [];
const ok = [];
const check = (cond, msg) => (cond ? ok : fails).push(msg);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}
const pages = walk(OUT).filter((p) => !p.includes("_not-found") && !p.endsWith("404.html"));
const read = (p) => readFileSync(p, "utf8").replace(/&amp;/g, "&");
const resolves = (href) => {
  const path = href.split("#")[0].split("?")[0];
  if (path === "" || path === "/") return existsSync(join(OUT, "index.html"));
  const clean = path.replace(/^\//, "");
  return existsSync(join(OUT, clean)) || existsSync(join(OUT, clean + ".html"));
};

// 1. Enlaces internos y anclas
for (const page of pages) {
  const html = read(page);
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).filter((h) => h.startsWith("/") && !h.startsWith("//") && !h.startsWith("/_next"));
  for (const h of new Set(hrefs)) check(resolves(h), `${page}: enlace ${h}`);
  const index = read(join(OUT, "index.html"));
  for (const h of new Set(hrefs.filter((x) => x.startsWith("/#") || x.includes("#")))) {
    const id = h.split("#")[1];
    if (id && (h.startsWith("/#") || h.startsWith("/?"))) check(index.includes(`id="${id}"`), `${page}: ancla #${id} existe en la portada`);
  }
}

// 2. Precios oficiales (sin IVA y con IVA) y ausencia de precios antiguos
const home = read(join(OUT, "index.html"));
const text = home.replace(/<!-- -->/g, "");
for (const v of ["$3,490", "$4,048.40", "$5,990", "$6,948.40", "$12,990", "$15,068.40", "$399", "$799", "$750", "$2,490", "$490", "$990", "$1,490", "$690", "$450"]) check(text.includes(v), `portada muestra ${v}`);
for (const v of ["$2,990", "$4,990", "$6,490", "$299", "$599", "$999", "$1,990", "12 meses", "hosting básico por"]) check(!text.includes(v), `portada no contiene el valor antiguo "${v}"`);
check(/Recomendado/.test(text), "Profesional marcado como recomendado");
for (const v of ["60%", "40%", "Lo que se paga aparte", "Cloudflare Pages", "a tu nombre"]) check(text.includes(v), `condiciones visibles: ${v}`);

// 3. Datos estructurados coherentes con lib/site.ts
const ld = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
const offers = ld.hasOfferCatalog.itemListElement;
check(offers.length === 3, "JSON-LD con 3 ofertas");
check(offers.some((o) => o.priceSpecification.price === 3490) && offers.some((o) => o.priceSpecification.price === 5990) && offers.some((o) => o.priceSpecification.minPrice === 12990), "JSON-LD con precios oficiales");
check(!JSON.stringify(ld).match(/ganancia|margen|rentabilidad/i), "JSON-LD sin datos internos");

// 4. Contacto: sin WhatsApp configurado no hay wa.me ni números inventados
const hasWa = /^52\d{10}$/.test((process.env.NEXT_PUBLIC_NAATIA_WHATSAPP || "").replace(/\D/g, ""));
const all = pages.map(read).join("\n");
if (!hasWa) check(!all.includes("wa.me/"), "sin número configurado no hay enlaces wa.me");
check(!/\b(?:\+?52)?\s?\d{2}\s?\d{4}\s?\d{4}\b/.test(all.replace(/<[^>]+>/g, " ").replace(/\$[\d,.]+/g, "")), "no aparecen números telefónicos");
check(all.includes("https://www.instagram.com/naatiamx/"), "Instagram oficial presente");
check(!/rentabilidad|ganancia empresarial|adquisición publicitaria/i.test(all), "la sección interna de rentabilidad no aparece en ninguna página");
check(!/<form[\s>]/i.test(all), "ninguna página tiene un formulario que envíe datos");

// 5. Demostraciones
const demos = ["clinica-dental", "constructora", "despacho-contable", "inmobiliaria", "taller-automotriz", "restaurante"];
for (const d of demos) {
  const p = join(OUT, "demostraciones", d + ".html");
  check(existsSync(p), `demo ${d} exportada`);
  if (!existsSync(p)) continue;
  const h = read(p);
  check(h.includes("Demostración ficticia hecha por Naatia"), `demo ${d} muestra el aviso de ficción`);
  check(h.includes("Cotizar un sitio similar"), `demo ${d} tiene llamada a contratar`);
  check(h.includes("Fotografías de Wikimedia Commons"), `demo ${d} acredita fotografías`);
  check(!/<form[\s>]|wa\.me\/52/.test(h), `demo ${d} no recibe pedidos ni pagos`);
  check(existsSync(join("public", "capturas", d + "-escritorio.webp")) && existsSync(join("public", "capturas", d + "-movil.webp")), `capturas de ${d}`);
}

// 6. SEO técnico
check(existsSync(join(OUT, "sitemap.xml")) && read(join(OUT, "sitemap.xml")).includes("/demostraciones/restaurante"), "sitemap con demos");
check(existsSync(join(OUT, "robots.txt")), "robots.txt");
check(home.includes('property="og:image"'), "Open Graph con imagen");
check(existsSync(join(OUT, "_redirects")) && existsSync(join(OUT, "_headers")), "_redirects y _headers para Cloudflare");

console.log(`✓ ${ok.length} comprobaciones correctas`);
if (fails.length) { console.log(`✗ ${fails.length} fallos:`); for (const f of fails) console.log("  - " + f); process.exit(1); }
