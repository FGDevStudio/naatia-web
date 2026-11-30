"use client";
import { useEffect, useRef, useState } from "react";
import { packages, mxn } from "@/lib/site";

// En celular muestra un paquete a la vez con un selector; en escritorio no se ve.
// Sin JavaScript, los tres paquetes siguen visibles uno debajo de otro.
export default function PlanTabs() {
  const [active, setActive] = useState<string>("profesional");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const el = document.getElementById("paquetes");
    if (el) el.dataset.show = active;
  }, [active]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const next = (i + dir + packages.length) % packages.length;
    setActive(packages[next].id);
    tabs.current[next]?.focus();
  };
  return (
    <div className="plan-tabs" role="tablist" aria-label="Elige un paquete">
      {packages.map((p, i) => (
        <button key={p.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" aria-selected={active === p.id} aria-controls={`oferta-${p.id}`} tabIndex={active === p.id ? 0 : -1} onClick={() => setActive(p.id)} onKeyDown={(e) => onKey(e, i)}>
          <span className="plan-tab-name">{p.short}</span>
          <span className="plan-tab-price num">{p.from ? "desde " : ""}{mxn(p.price)}</span>
        </button>
      ))}
    </div>
  );
}
