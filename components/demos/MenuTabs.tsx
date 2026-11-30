"use client";
import { useRef, useState } from "react";

const menu: { cat: string; items: [string, string, string][] }[] = [
  { cat: "Antojitos", items: [["Tlacoyos de frijol", "Nopales, queso fresco y salsa verde", "$85"], ["Quesadillas de flor de calabaza", "Tortilla de maíz azul", "$95"], ["Sopes de chorizo", "Crema, queso y cebolla", "$90"]] },
  { cat: "Platos fuertes", items: [["Mole poblano", "Pieza de pollo, arroz rojo y ajonjolí", "$210"], ["Chiles en nogada", "En temporada, de agosto a septiembre", "$260"], ["Cecina con nopal asado", "Frijoles de olla y tortillas", "$230"]] },
  { cat: "Bebidas", items: [["Agua de jamaica", "Jarra de un litro", "$70"], ["Café de olla", "Canela y piloncillo", "$45"], ["Atole de temporada", "Pregunta el sabor del día", "$40"]] },
  { cat: "Postres", items: [["Arroz con leche", "Canela y pasas", "$60"], ["Flan de cajeta", "Hecho en casa", "$65"]] }
];

// Selector de categorías con teclado: flechas para moverse entre pestañas.
export default function MenuTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = (i + dir + menu.length) % menu.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="dc-menu">
      <div className="dc-tabs" role="tablist" aria-label="Categorías del menú">
        {menu.map((m, i) => (
          <button key={m.cat} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`tab-${i}`} aria-selected={i === active} aria-controls={`panel-${i}`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} onKeyDown={(e) => onKey(e, i)}>{m.cat}</button>
        ))}
      </div>
      {menu.map((m, i) => (
        <div key={m.cat} role="tabpanel" id={`panel-${i}`} aria-labelledby={`tab-${i}`} hidden={i !== active} className="dc-panel">
          <ul>{m.items.map(([n, d, p]) => <li key={n}><h3>{n}</h3><p>{d}</p><span className="dc-item-price">{p}</span></li>)}</ul>
        </div>
      ))}
    </div>
  );
}
