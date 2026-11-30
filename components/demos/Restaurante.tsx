import { Hepta_Slab, Golos_Text } from "next/font/google";
import DemoShell, { Photo } from "./DemoShell";
import DemoAction from "./DemoAction";
import MenuTabs from "./MenuTabs";

const display = Hepta_Slab({ weight: ["700"], subsets: ["latin"], display: "swap", variable: "--d-display" });
const body = Golos_Text({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--d-body" });

export default function Restaurante() {
  return (
    <DemoShell slug="restaurante" theme={`d-comal ${display.variable} ${body.variable}`} credits={["chillies", "dough", "diningRoom", "table"]}>
      <header className="dc-nav">
        <p className="dc-logo">Comal</p>
        <nav aria-label="Demostración"><a href="#menu">Menú</a><a href="#lugar">El lugar</a></nav>
      </header>
      <section className="dc-hero">
        <Photo k="chillies" alt="Montón de chiles secos rojos" className="dc-hero-img" priority sizes="100vw" />
        <div className="dc-hero-text">
          <h1>Cocina de barrio, hecha al momento.</h1>
          <p>Tortillas a mano, salsas del día y una carta de temporada.</p>
          <DemoAction className="dc-btn" note="Demostración: aquí el restaurante real conectaría reservas o WhatsApp.">Reservar mesa</DemoAction>
        </div>
      </section>
      <section id="menu" className="dc-section">
        <h2>Menú</h2>
        <p className="dc-menu-note">Platillos y precios ilustrativos.</p>
        <MenuTabs />
      </section>
      <section className="dc-gallery" aria-label="Galería">
        <Photo k="dough" alt="Manos extendiendo masa con rodillo sobre una tabla enharinada" />
        <Photo k="diningRoom" alt="Comedor con lámparas de papel y barra" />
        <Photo k="table" alt="Mesa redonda con mantel blanco bajo una ventana en arco" />
      </section>
      <section id="lugar" className="dc-section dc-place">
        <h2>El lugar</h2>
        <dl>
          <div><dt>Horario</dt><dd>Martes a domingo, de 13:00 a 22:00</dd></div>
          <div><dt>Dirección</dt><dd>Calle Ejemplo 45, Puebla, Pue. Dirección ilustrativa.</dd></div>
          <div><dt>Para llevar</dt><dd>Pedidos por teléfono en horario de servicio.</dd></div>
        </dl>
      </section>
    </DemoShell>
  );
}
