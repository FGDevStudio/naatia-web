import { Rethink_Sans, IBM_Plex_Sans } from "next/font/google";
import DemoShell, { Photo } from "./DemoShell";
import DemoAction from "./DemoAction";

const display = Rethink_Sans({ weight: ["700"], subsets: ["latin"], display: "swap", variable: "--d-display" });
const body = IBM_Plex_Sans({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--d-body" });

const services: [string, string][] = [
  ["Contabilidad mensual", "Registro, conciliaciones y estados financieros cada mes."],
  ["Declaraciones", "Mensuales y anuales, con el cálculo explicado antes de pagar."],
  ["Nómina e IMSS", "Recibos, cuotas obrero patronales y altas de trabajadores."],
  ["Facturación", "Configuración de CFDI y orden en tus comprobantes."]
];
const steps: [string, string][] = [
  ["Diagnóstico", "Revisamos tu situación fiscal y lo que está pendiente."],
  ["Propuesta", "Una cuota mensual fija con lo que incluye por escrito."],
  ["Seguimiento", "Cada mes recibes un resumen de lo presentado y lo que sigue."]
];

export default function Contable() {
  return (
    <DemoShell slug="despacho-contable" theme={`d-ledger ${display.variable} ${body.variable}`} credits={["calculator", "office", "notebook"]}>
      <header className="dl-nav">
        <p className="dl-logo">Ríos Vega <span>Contadores</span></p>
        <nav aria-label="Demostración"><a href="#servicios">Servicios</a><a href="#como">Cómo trabajamos</a></nav>
      </header>
      <section className="dl-hero">
        <div className="dl-hero-text">
          <h1>Tus impuestos al día, y explicados.</h1>
          <p>Contabilidad para personas físicas con actividad empresarial y pymes.</p>
          <DemoAction className="dl-btn" note="Demostración: aquí el despacho real recibiría consultas por WhatsApp.">Agendar una llamada</DemoAction>
        </div>
        <Photo k="calculator" alt="Calculadora de bolsillo antigua color crema" className="dl-hero-img" priority />
      </section>
      <section id="servicios" className="dl-section">
        <h2>Servicios</h2>
        <div className="dl-services">{services.map(([t, l]) => <article key={t}><h3>{t}</h3><p>{l}</p></article>)}</div>
      </section>
      <section id="como" className="dl-section dl-how">
        <Photo k="office" alt="Edificio de oficinas de vidrio al anochecer" className="dl-how-img" />
        <div>
          <h2>Cómo trabajamos</h2>
          <ol className="dl-steps">{steps.map(([t, l]) => <li key={t}><h3>{t}</h3><p>{l}</p></li>)}</ol>
        </div>
      </section>
      <section className="dl-note">
        <Photo k="notebook" alt="Manos escribiendo en una libreta junto a una taza" className="dl-note-img" />
        <p>Sin letras chiquitas: sabes qué vamos a presentar, cuándo y cuánto te va a costar.</p>
      </section>
    </DemoShell>
  );
}
