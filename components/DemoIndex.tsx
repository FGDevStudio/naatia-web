"use client";
import Link from "next/link";
import { useState } from "react";
import { demos } from "@/lib/site";

// Índice de demostraciones adaptado del componente "Project Index" (ssychui, 21st.dev):
// filas tipográficas y la vista previa como recompensa al pasar o enfocar.
// Cambios: sin framer-motion (CSS de opacidad), vista previa fija con capturas reales
// de escritorio y celular. En celular las filas se vuelven un carrusel deslizable
// con la captura móvil de cada demo.
export default function DemoIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="demo-index">
      <ol className="demo-rows">
        {demos.map((d, i) => (
          <li key={d.slug} className={i === active ? "demo-row is-active" : "demo-row"} onPointerEnter={() => setActive(i)} onFocusCapture={() => setActive(i)}>
            <img className="demo-row-thumb" src={`/capturas/${d.slug}-escritorio.webp`} alt="" width={1200} height={750} loading="lazy" decoding="async" />
            <Link className="demo-row-main" href={`/demostraciones/${d.slug}`}>
              <span className="demo-row-sector">{d.sector}</span>
              <span className="demo-row-name">{d.name}, negocio ficticio</span>
            </Link>
            <p className="demo-row-blurb">{d.blurb}</p>
            <figure className="demo-row-shot">
              <picture>
                <source media="(max-width: 60rem)" srcSet={`/capturas/${d.slug}-movil.webp`} width={390} height={844} />
                <img src={`/capturas/${d.slug}-escritorio.webp`} alt={`Captura de la demostración para ${d.sector.toLowerCase()}`} width={1200} height={750} loading="lazy" decoding="async" />
              </picture>
            </figure>
            <p className="demo-row-actions">
              <Link href={`/demostraciones/${d.slug}`}>Abrir la demostración</Link>
              <Link href={`/?paquete=${d.package}&ejemplo=${d.slug}#cotizar`}>Quiero una similar</Link>
            </p>
          </li>
        ))}
      </ol>
      <div className="demo-stage" aria-hidden="true">
        {demos.map((d, i) => (
          <div key={d.slug} className={i === active ? "demo-stage-pair is-active" : "demo-stage-pair"}>
            <img className="shot-desktop" src={`/capturas/${d.slug}-escritorio.webp`} alt="" width={1200} height={750} loading="lazy" decoding="async" />
            <img className="shot-phone" src={`/capturas/${d.slug}-movil.webp`} alt="" width={390} height={844} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
    </div>
  );
}
