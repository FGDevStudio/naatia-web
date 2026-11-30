"use client";
import { useState } from "react";

// Botón ilustrativo: se ve y se comporta como el real, pero no agenda, no pide ni cobra.
export default function DemoAction({ children, className, note = "Es una demostración: este botón no envía nada." }: { children: React.ReactNode; className?: string; note?: string }) {
  const [shown, setShown] = useState(false);
  return (
    <span className="demo-action-wrap">
      <button type="button" className={className} onClick={() => setShown(true)}>{children}</button>
      <span className="demo-action-note" role="status">{shown ? note : ""}</span>
    </span>
  );
}
