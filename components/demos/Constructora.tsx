import { Antonio, Archivo } from "next/font/google";
import DemoShell, { Photo } from "./DemoShell";
import DemoAction from "./DemoAction";

const display = Antonio({ weight: "700", subsets: ["latin"], display: "swap", variable: "--d-display" });
const body = Archivo({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--d-body" });

const services: [string, string][] = [
  ["Obra nueva", "Casa habitación y locales, de la cimentación a la entrega."],
  ["Remodelación", "Ampliaciones, cambios de distribución y renovación de fachadas."],
  ["Acabados", "Pisos, recubrimientos, cancelería y pintura con calendario."],
  ["Supervisión", "Visitas de obra con reporte escrito y fotos de avance."]
];

export default function Constructora() {
  return (
    <DemoShell slug="constructora" theme={`d-build ${display.variable} ${body.variable}`} credits={["workersMexico", "formwork", "concreteStairs", "stairwell"]}>
      <header className="db-nav">
        <p className="db-logo">Pilar Obra</p>
        <nav aria-label="Demostración"><a href="#servicios">Servicios</a><a href="#obras">Obras</a><a href="#empresa">Empresa</a></nav>
      </header>
      <section className="db-hero">
        <Photo k="workersMexico" alt="Siluetas de trabajadores de la construcción sobre una estructura de varilla" className="db-hero-img" priority sizes="100vw" />
        <div className="db-hero-text">
          <h1>Construimos con planos claros</h1>
          <p>Presupuesto por partidas, calendario de obra y un responsable que te contesta.</p>
          <DemoAction className="db-btn" note="Demostración: aquí el cliente real recibiría solicitudes de presupuesto.">Solicitar presupuesto</DemoAction>
        </div>
      </section>
      <section id="servicios" className="db-section">
        <h2>Servicios</h2>
        <ol className="db-services">{services.map(([t, l]) => <li key={t}><h3>{t}</h3><p>{l}</p></li>)}</ol>
      </section>
      <section id="obras" className="db-section db-works">
        <h2>Obras de ejemplo</h2>
        <figure className="db-work db-work-lead"><Photo k="formwork" alt="Carpintero con casco clavando cimbra de madera" /><figcaption>Casa habitación, cimbra y colado de losa. Proyecto de ejemplo.</figcaption></figure>
        <figure className="db-work"><Photo k="concreteStairs" alt="Escalera de concreto con bordes blancos y lámpara redonda" /><figcaption>Escalera de concreto aparente. Proyecto de ejemplo.</figcaption></figure>
        <figure className="db-work"><Photo k="stairwell" alt="Cubo de escalera de concreto iluminado de noche" /><figcaption>Edificio de departamentos. Proyecto de ejemplo.</figcaption></figure>
      </section>
      <section id="empresa" className="db-statement">
        <p>Una obra bien llevada se nota en el papel antes que en el muro: cada partida cotizada, cada cambio por escrito.</p>
      </section>
    </DemoShell>
  );
}
