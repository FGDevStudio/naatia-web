import { Libre_Bodoni, Karla } from "next/font/google";
import DemoShell, { Photo } from "./DemoShell";
import DemoAction from "./DemoAction";
import type { PhotoKey } from "@/lib/site";

const display = Libre_Bodoni({ weight: ["400"], subsets: ["latin"], display: "swap", variable: "--d-display" });
const body = Karla({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--d-body" });

const listings: { k: PhotoKey; title: string; place: string; facts: string; price: string; alt: string }[] = [
  { k: "townhouse", title: "Casa con jardín al frente", place: "Querétaro, Qro.", facts: "3 recámaras, 2 baños, 180 m²", price: "$4,850,000", alt: "Casa de ladrillo pintado con persianas verdes y jardín" },
  { k: "bedroom", title: "Departamento con luz natural", place: "Guadalajara, Jal.", facts: "2 recámaras, 2 baños, 96 m²", price: "$3,200,000", alt: "Recámara moderna con cama blanca y luz de sol" },
  { k: "lounge", title: "Casa de descanso", place: "Mérida, Yuc.", facts: "4 recámaras, 3 baños, 260 m²", price: "$6,900,000", alt: "Estancia con camastro de madera y puertas altas verdes" }
];

export default function Inmobiliaria() {
  return (
    <DemoShell slug="inmobiliaria" theme={`d-estate ${display.variable} ${body.variable}`} credits={["glassFacade", "townhouse", "bedroom", "lounge"]}>
      <header className="de-nav">
        <p className="de-logo">Casa Solar</p>
        <nav aria-label="Demostración"><a href="#propiedades">Propiedades</a><a href="#servicios">Servicios</a></nav>
      </header>
      <section className="de-hero">
        <h1>Casas que se recorren antes de visitarlas.</h1>
        <Photo k="glassFacade" alt="Fachada curva de vidrio azul en paneles diagonales" className="de-hero-img" priority />
        <p>Fotos completas, datos claros y acompañamiento hasta la firma.</p>
      </section>
      <section id="propiedades" className="de-section">
        <h2>Propiedades de ejemplo</h2>
        <div className="de-listings">
          {listings.map((l) => (
            <article key={l.title} className="de-listing">
              <Photo k={l.k} alt={l.alt} />
              <h3>{l.title}</h3>
              <p className="de-place">{l.place}</p>
              <p className="de-facts">{l.facts}</p>
              <p className="de-price">{l.price} <span>precio ilustrativo</span></p>
              <DemoAction className="de-link" note="Demostración: aquí se abriría la ficha completa con galería y ubicación.">Ver ficha</DemoAction>
            </article>
          ))}
        </div>
      </section>
      <section id="servicios" className="de-section de-services">
        <h2>Comprar, vender o rentar</h2>
        <dl>
          <div><dt>Compra</dt><dd>Te mostramos opciones que sí cumplen lo que buscas y revisamos la documentación.</dd></div>
          <div><dt>Venta</dt><dd>Fotografía, precio sugerido con comparables y difusión de tu propiedad.</dd></div>
          <div><dt>Renta</dt><dd>Filtro de inquilinos, contrato y entrega con inventario.</dd></div>
        </dl>
        <DemoAction className="de-btn" note="Demostración: aquí la inmobiliaria real recibiría mensajes por WhatsApp.">Hablar con un asesor</DemoAction>
      </section>
    </DemoShell>
  );
}
