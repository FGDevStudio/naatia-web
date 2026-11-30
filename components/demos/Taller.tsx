import { Tektur, Chivo } from "next/font/google";
import DemoShell, { Photo } from "./DemoShell";
import DemoAction from "./DemoAction";

const display = Tektur({ weight: ["700"], subsets: ["latin"], display: "swap", variable: "--d-display" });
const body = Chivo({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--d-body" });

const packs: { name: string; items: string[] }[] = [
  { name: "Servicio menor", items: ["Cambio de aceite y filtro", "Revisión de niveles", "Inspección de 20 puntos"] },
  { name: "Servicio mayor", items: ["Todo el servicio menor", "Bujías y filtros de aire", "Limpieza de cuerpo de aceleración"] },
  { name: "Frenos", items: ["Balatas delanteras o traseras", "Rectificado de discos", "Purga de líquido"] },
  { name: "Diagnóstico", items: ["Escaneo computarizado", "Prueba de manejo", "Reporte con fotos"] }
];

export default function Taller() {
  return (
    <DemoShell slug="taller-automotriz" theme={`d-garage ${display.variable} ${body.variable}`} credits={["workbench", "tools", "moped"]}>
      <header className="dg-nav">
        <p className="dg-logo">Torque</p>
        <nav aria-label="Demostración"><a href="#paquetes">Paquetes</a><a href="#trabajos">Trabajos</a></nav>
      </header>
      <section className="dg-hero">
        <div className="dg-hero-text">
          <h1>Tu auto, revisado y explicado</h1>
          <p>Fotos de lo que encontramos. Nada se toca sin tu autorización.</p>
          <DemoAction className="dg-btn" note="Demostración: aquí el taller real recibiría citas por WhatsApp.">Agendar servicio</DemoAction>
        </div>
        <Photo k="workbench" alt="Banco de trabajo con llaves y herramientas bajo una ventana" className="dg-hero-img" priority />
      </section>
      <section id="paquetes" className="dg-section">
        <h2>Paquetes</h2>
        <div className="dg-packs">
          {packs.map((p) => (
            <article key={p.name}>
              <h3>{p.name}</h3>
              <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="dg-price">Precio según vehículo</p>
            </article>
          ))}
        </div>
      </section>
      <section id="trabajos" className="dg-section dg-works">
        <h2>Trabajos de ejemplo</h2>
        <figure><Photo k="tools" alt="Herramientas acomodadas en círculo: martillo, pinzas, llaves y desarmadores" /><figcaption>Herramienta ordenada para cada trabajo.</figcaption></figure>
        <figure><Photo k="moped" alt="Manos revisando una motoneta roja en un taller" /><figcaption>Revisión de motocicletas y motonetas.</figcaption></figure>
      </section>
    </DemoShell>
  );
}
