"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { packages, demos, mxn, withIva, HAS_WHATSAPP, INSTAGRAM, INSTAGRAM_HANDLE } from "@/lib/site";
import ContactLink from "@/components/ContactLink";

const legacy: Record<string, string> = { start: "esencial", business: "profesional", catalog: "ecommerce" };
const options = [...packages.map((p) => p.id as string), "orientacion"];

// Cotizador sin recopilar datos personales: arma el mensaje y abre WhatsApp (o Instagram).
export default function QuoteForm() {
  const query = useSearchParams();
  const [service, setService] = useState("profesional");
  const demoSlug = query.get("ejemplo") || "";
  const demo = demos.find((d) => d.slug === demoSlug);
  useEffect(() => {
    const raw = query.get("paquete") || "";
    const v = legacy[raw] || raw;
    if (options.includes(v)) setService(v);
  }, [query]);
  const chosen = packages.find((p) => p.id === service);
  const message = chosen
    ? `Hola Naatia, quiero cotizar ${chosen.name} (${chosen.from ? "desde " : ""}${mxn(chosen.price)} + IVA)${demo ? `, con un estilo como la demostración de ${demo.sector.toLowerCase()}` : ""}. Mi negocio es: `
    : `Hola Naatia, necesito orientación para elegir el paquete adecuado${demo ? ` (vi la demostración de ${demo.sector.toLowerCase()})` : ""}. Mi negocio es: `;
  return (
    <div className="quote">
      <fieldset className="quote-options">
        <legend>¿Qué te interesa?</legend>
        {packages.map((p) => (
          <label key={p.id} className="quote-option">
            <input type="radio" name="paquete" value={p.id} checked={service === p.id} onChange={() => setService(p.id)} />
            <span className="quote-option-name">{p.short}</span>
            <span className="quote-option-price num">{p.from ? "desde " : ""}{mxn(p.price)} + IVA</span>
          </label>
        ))}
        <label className="quote-option">
          <input type="radio" name="paquete" value="orientacion" checked={service === "orientacion"} onChange={() => setService("orientacion")} />
          <span className="quote-option-name">No sé todavía</span>
          <span className="quote-option-price">Te orientamos</span>
        </label>
      </fieldset>
      <div className="quote-preview" aria-live="polite">
        <p className="quote-preview-label">Tu mensaje</p>
        <p className="quote-preview-text">{message}<span className="quote-caret">…</span></p>
        {chosen && <p className="quote-preview-meta num">Total con IVA: {chosen.from ? "desde " : ""}{mxn(withIva(chosen.price), true)}. Entrega estimada: {chosen.time}.</p>}
      </div>
      <ContactLink className="btn btn-primary btn-large" message={message} placement="cotizador" pkg={service} demo={demo?.slug}>
        {HAS_WHATSAPP ? "Enviar por WhatsApp" : "Escribir por Instagram"}
      </ContactLink>
      <p className="quote-note">
        {HAS_WHATSAPP
          ? <>Se abre WhatsApp con el mensaje listo; tú decides si lo envías. También estamos en <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram {INSTAGRAM_HANDLE}</a>.</>
          : <>Se abre nuestro Instagram {INSTAGRAM_HANDLE}; mándanos este mensaje por directo. Cotizar no te compromete a nada.</>}
      </p>
    </div>
  );
}
