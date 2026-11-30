import { Castoro, Figtree } from "next/font/google";
import DemoShell, { Photo } from "./DemoShell";
import DemoAction from "./DemoAction";

const display = Castoro({ weight: "400", subsets: ["latin"], display: "swap", variable: "--d-display" });
const body = Figtree({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--d-body" });

const treatments: [string, string][] = [
  ["Valoración y limpieza", "Revisión completa, radiografía si hace falta y limpieza profesional."],
  ["Ortodoncia", "Brackets o alineadores, con un plan que entiendes antes de empezar."],
  ["Implantes", "Reposición de piezas con valoración previa y seguimiento."],
  ["Endodoncia", "Tratamiento de conductos con anestesia local y control posterior."],
  ["Blanqueamiento", "En consultorio, después de revisar que tus dientes estén sanos."],
  ["Odontopediatría", "Consultas pensadas para que niñas y niños vuelvan tranquilos."]
];
const hours: [string, string][] = [["Lunes a viernes", "9:00 a 19:00"], ["Sábado", "9:00 a 14:00"], ["Domingo", "Cerrado"]];

export default function Dental() {
  return (
    <DemoShell slug="clinica-dental" theme={`d-dental ${display.variable} ${body.variable}`} credits={["stethoscope", "corridor"]}>
      <header className="dd-nav">
        <p className="dd-logo">Clínica Alba</p>
        <nav aria-label="Demostración"><a href="#tratamientos">Tratamientos</a><a href="#horarios">Horarios</a><a href="#ubicacion">Ubicación</a></nav>
      </header>
      <section className="dd-hero">
        <div>
          <h1>Atención dental sin prisas.</h1>
          <p>Te explicamos cada tratamiento antes de empezar.</p>
          <DemoAction className="dd-btn" note="Demostración: aquí el cliente real conectaría su agenda o su WhatsApp.">Agendar valoración</DemoAction>
        </div>
        <Photo k="stethoscope" alt="Manos de un profesional de la salud con bata blanca sosteniendo un estetoscopio" className="dd-hero-img" priority />
      </section>
      <section id="tratamientos" className="dd-section">
        <h2>Tratamientos</h2>
        <ul className="dd-list">{treatments.map(([t, l]) => <li key={t}><h3>{t}</h3><p>{l}</p></li>)}</ul>
      </section>
      <section className="dd-quote">
        <Photo k="corridor" alt="Pasillo limpio y luminoso de una clínica" className="dd-quote-img" />
        <p>Un consultorio limpio, citas puntuales y un plan escrito para cada paciente.</p>
      </section>
      <section id="horarios" className="dd-section dd-split">
        <div>
          <h2>Horarios</h2>
          <table className="dd-table"><tbody>{hours.map(([d, h]) => <tr key={d}><th scope="row">{d}</th><td>{h}</td></tr>)}</tbody></table>
        </div>
        <div id="ubicacion">
          <h2>Ubicación</h2>
          <p className="dd-address">Calle Ejemplo 123, colonia Centro, Ciudad de México. Dirección ilustrativa.</p>
          <DemoAction className="dd-btn dd-btn-ghost" note="Demostración: aquí iría el enlace a Google Maps del negocio.">Cómo llegar</DemoAction>
        </div>
      </section>
    </DemoShell>
  );
}
