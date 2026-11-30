"use client";
import { useEffect, useState } from "react";
import { LOWEST_PRICE, mxn } from "@/lib/site";

// Barra fija de cotización en celular: aparece al dejar atrás el hero
// y se oculta cuando el cotizador ya está en pantalla.
export default function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero");
    const quote = document.getElementById("cotizar");
    if (!hero || !quote || !("IntersectionObserver" in window)) return;
    let pastHero = false, atQuote = false;
    const update = () => setShow(pastHero && !atQuote);
    const o1 = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); });
    const o2 = new IntersectionObserver(([e]) => { atQuote = e.isIntersecting; update(); }, { threshold: 0.15 });
    o1.observe(hero); o2.observe(quote);
    return () => { o1.disconnect(); o2.disconnect(); };
  }, []);
  return (
    <div className={show ? "mobile-cta is-shown" : "mobile-cta"} aria-hidden={!show}>
      <p><span>Páginas web desde</span> <strong className="num">{mxn(LOWEST_PRICE)}</strong> <span>+ IVA</span></p>
      <a className="btn btn-primary" href="#cotizar" tabIndex={show ? 0 : -1}>Cotizar</a>
    </div>
  );
}
