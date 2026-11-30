import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import DemoIndex from "@/components/DemoIndex";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PlanTabs from "@/components/PlanTabs";
import MobileCta from "@/components/MobileCta";
import { packages, comparison, maintenance, maintenanceTerms, extras, faqs, processStages, mxn, withIva, LOWEST_PRICE, DOMAIN_REFERENCE, SITE_URL, type PhotoKey } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: SITE_URL + "/" } };

// Fotografías que aparecen dentro de las capturas de demostraciones mostradas en esta página.
const credits: PhotoKey[] = ["workersMexico", "formwork", "stethoscope", "corridor", "calculator", "office", "townhouse", "bedroom", "workbench", "tools", "chillies", "dough", "diningRoom"];

const benefits: [string, string][] = [
  ["Confianza al primer vistazo", "Un sitio con tu nombre dice que el negocio es serio y está activo."],
  ["Tus servicios, explicados una vez", "Lo que haces, para quién y dónde, disponible a cualquier hora."],
  ["Pedir cotización, en un toque", "Botones de WhatsApp donde el cliente decide escribirte."],
  ["Una dirección propia", "Tus redes llevan a tu página; tu página no depende de un algoritmo."],
  ["Todo en un mismo lugar", "Ubicación, horarios, fotos y contacto, bien presentados."]
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-text">
              <p className="hero-figure num" aria-label={`Desde ${mxn(LOWEST_PRICE)} pesos más IVA`}>
                <span className="hero-figure-from">desde</span>{mxn(LOWEST_PRICE)}
              </p>
              <p className="hero-figure-unit">MXN más IVA, pago único. Atendemos a negocios de todo México.</p>
              <h1 id="hero-title">Tu negocio merece una web extraordinaria.</h1>
              <p className="lead">Páginas profesionales que transmiten confianza y facilitan que nuevos clientes te contacten.</p>
              <div className="actions">
                <Link className="btn btn-primary btn-large" href="/#cotizar">Cotizar mi página</Link>
                <Link className="btn btn-secondary btn-large" href="/#demostraciones">Ver proyectos</Link>
              </div>
            </div>
            <figure className="hero-visual">
              <div className="hero-shots">
                <img className="shot-desktop" src="/capturas/constructora-escritorio.webp" alt="Demostración para una constructora vista en escritorio" width={1200} height={750} fetchPriority="high" decoding="async" />
                <img className="shot-phone" src="/capturas/restaurante-movil.webp" alt="Demostración para un restaurante vista en celular" width={390} height={844} decoding="async" />
              </div>
              <figcaption>Demostraciones navegables de Naatia para negocios ficticios: una constructora y un restaurante.</figcaption>
            </figure>
          </div>
        </section>

        <section id="servicios" className="section benefits" aria-labelledby="servicios-title">
          <div className="container">
            <div className="head-block head-split">
              <h2 id="servicios-title">Lo que tu página hace mientras atiendes</h2>
              <p className="lead">Una página no vende sola. Sí hace más fácil que te conozcan y te escriban.</p>
            </div>
            <ol className="rows">
              {benefits.map(([title, line]) => <li key={title}><h3>{title}</h3><p>{line}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="demostraciones" className="section portfolio" aria-labelledby="portafolio-title">
          <div className="container">
            <div className="head-block head-split">
              <h2 id="portafolio-title">Seis demostraciones navegables</h2>
              <p className="lead">Sitios ficticios hechos por Naatia para seis sectores. Ninguno es un cliente real; todos son puntos de partida para el tuyo.</p>
            </div>
            <DemoIndex />
          </div>
        </section>

        <section id="precios" className="section band-cantera pricing" aria-labelledby="precios-title">
          <div className="container">
            <div className="head-block head-split">
              <h2 id="precios-title">Precios publicados, sin letra chica</h2>
              <p className="lead">Pago único por desarrollo. Ves el precio más IVA y el total que pagarías.</p>
            </div>
            <PlanTabs />
            <div className="offers" id="paquetes">
              {packages.map((p) => (
                <article key={p.id} id={`oferta-${p.id}`} className={p.featured ? "offer is-featured" : "offer"} aria-labelledby={`plan-${p.id}`}>
                  <div className="offer-top">
                    <h3 id={`plan-${p.id}`}>{p.name}</h3>
                    {p.featured && <p className="offer-tag">Recomendado</p>}
                  </div>
                  <p className="offer-audience">{p.audience}</p>
                  <p className="offer-price num">{p.from && <span className="offer-from">desde </span>}{mxn(p.price)}<span className="offer-unit">MXN más IVA</span></p>
                  <p className="offer-total num">Total con IVA: {p.from ? "desde " : ""}{mxn(withIva(p.price), true)}</p>
                  <p className="offer-time">{p.payment}. Entrega estimada: {p.time}. Garantía de 30 días.</p>
                  <ul className="offer-highlights">{p.highlights.map((x) => <li key={x}>{x}</li>)}</ul>
                  <Link className={p.featured ? "btn btn-primary" : "btn btn-secondary"} href={`/?paquete=${p.id}#cotizar`}>Cotizar {p.short}</Link>
                  <details className="offer-details">
                    <summary>Todo lo que incluye y lo que no</summary>
                    <h4>Incluye</h4>
                    <ul>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                    <h4>No incluye</h4>
                    <ul className="excludes">{p.excludes.map((x) => <li key={x}>{x}</li>)}</ul>
                    {p.id === "ecommerce" && <p>La plataforma se elige según tu negocio. Las funciones especiales se cotizan por separado.</p>}
                  </details>
                </article>
              ))}
            </div>

            <div className="compare-wrap" role="region" aria-labelledby="compara-title" tabIndex={0}>
              <table className="compare">
                <caption id="compara-title">Diferencias entre paquetes</caption>
                <thead><tr><th scope="col"><span className="visually-hidden">Concepto</span></th>{packages.map((p) => <th scope="col" key={p.id}>{p.short}</th>)}</tr></thead>
                <tbody>
                  {comparison.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((v, i) => <td key={i}>{v}</td>)}</tr>)}
                </tbody>
              </table>
              <div className="compare-mobile">
                {packages.map((p, i) => (
                  <div key={p.id} className="compare-mobile-item">
                    <p className="compare-mobile-name">{p.short}</p>
                    <dl>{comparison.map((row) => <div key={row.label}><dt>{row.label}</dt><dd>{row.values[i]}</dd></div>)}</dl>
                  </div>
                ))}
              </div>
              <p className="compare-note">* Formulario cuando exista infraestructura compatible y aviso de privacidad. Analytics y Search Console con tus cuentas y el consentimiento requerido.</p>
            </div>

            <div className="apart">
              <h3>Lo que se paga aparte</h3>
              <dl>
                <div><dt>Dominio</dt><dd>Lo compras tú y queda a tu nombre; nosotros lo configuramos. Un .com o .com.mx suele costar {DOMAIN_REFERENCE}, según proveedor. No garantizamos ese precio.</dd></div>
                <div><dt>Alojamiento</dt><dd>Usamos alojamiento estático con uso comercial, como Cloudflare Pages. Si tu sitio cabe en un plan gratuito compatible, no pagas suscripción al inicio. Todo servicio de pago lo apruebas y lo pagas tú.</dd></div>
                <div><dt>Tiendas</dt><dd>Shopify o Tiendanube cobran su suscripción, temas, aplicaciones y comisiones directamente a la persona dueña de la tienda.</dd></div>
                <div><dt>Forma de pago</dt><dd>60% de anticipo para empezar y 40% al aprobar, antes de publicar. Revisas una versión de demostración antes de liquidar.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section id="proceso" className="section process" aria-labelledby="proceso-title">
          <div className="container">
            <div className="head-block head-split">
              <h2 id="proceso-title">60% para empezar, 40% al publicar</h2>
              <p className="lead">Así trabajamos: ocho pasos en cuatro etapas. El plazo corre cuando tenemos anticipo, textos, logotipo, fotos, accesos y alcance confirmado.</p>
            </div>
            <ol className="stages">
              {processStages.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <ul>{s.steps.map((x) => <li key={x}>{x}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="mantenimiento" className="section band-deep upkeep" aria-labelledby="mantenimiento-title">
          <div className="container">
            <div className="head-block head-split">
              <h2 id="mantenimiento-title">Tu página sigue siendo tuya</h2>
              <p className="lead">Después de publicar, el mantenimiento es opcional y mes a mes. Puedes no contratarlo.</p>
            </div>
            <div className="plans">
              {maintenance.map((m) => (
                <article key={m.id} className="plan" aria-labelledby={`plan-${m.id}`}>
                  <h3 id={`plan-${m.id}`}>{m.name}</h3>
                  <p className="plan-price num">{mxn(m.price)}<span> MXN más IVA al mes</span></p>
                  <ul>{m.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <Link className="text-link" href={`/?paquete=orientacion&plan=${m.id}#cotizar`}>Preguntar por {m.name.replace("Naatia ", "")}</Link>
                </article>
              ))}
            </div>
            <div className="upkeep-foot">
              <ul className="terms">{maintenanceTerms.map((t) => <li key={t}>{t}</li>)}</ul>
              <div>
                <table className="extras">
                  <caption>Servicios adicionales, precios de referencia más IVA</caption>
                  <tbody>{extras.map(([name, price]) => <tr key={name}><th scope="row">{name}</th><td className="num">desde {mxn(price)}</td></tr>)}</tbody>
                </table>
                <p className="extras-note">Cada servicio tiene un alcance definido. La administración anual no incluye lo que cobra el registrador o el proveedor de alojamiento. Integraciones complejas, sistemas a medida, automatizaciones, aplicaciones y bases de datos se cotizan individualmente.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="preguntas" className="section faq" aria-labelledby="preguntas-title">
          <div className="container faq-grid">
            <div className="head-block">
              <h2 id="preguntas-title">Preguntas frecuentes</h2>
              <p className="lead">Lo que conviene saber antes de contratar.</p>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary><h3>{q}</h3></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="cotizar" className="section close" aria-labelledby="cotizar-title">
          <div className="container close-grid">
            <div className="close-text">
              <h2 id="cotizar-title" className="display-s">Cuéntanos de tu negocio.</h2>
              <p className="lead">Elige un paquete y envíanos el mensaje. Te respondemos con alcance, precio y plazo.</p>
              <ol className="close-steps">
                <li><strong>Nos cuentas tu idea.</strong> Qué vendes y qué necesitas.</li>
                <li><strong>Revisamos el alcance.</strong> Te decimos precio y plazo por escrito.</li>
                <li><strong>Decides sin presión.</strong> Cotizar no es contratar.</li>
              </ol>
            </div>
            <Suspense fallback={<p>Cargando opciones…</p>}><QuoteForm /></Suspense>
          </div>
        </section>
      </main>
      <Footer credits={credits} />
      <WhatsAppFloat />
      <MobileCta />
    </>
  );
}
