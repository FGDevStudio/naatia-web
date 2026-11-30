"use client";
import Script from "next/script";
import { useEffect, useState } from "react";

// GA4 y Meta Pixel solo se cargan si (1) existen sus variables y (2) la persona acepta.
// Sin variables configuradas no aparece ningún aviso ni se carga nada.
const GA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const HAS_GA = /^G-[A-Z0-9]+$/.test(GA);
const HAS_PIXEL = /^\d+$/.test(PIXEL);
const KEY = "naatia_consent";

export default function Analytics() {
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const v = localStorage.getItem(KEY); if (v === "granted" || v === "denied") setConsent(v); } catch {}
    setReady(true);
  }, []);
  if (!HAS_GA && !HAS_PIXEL) return null;
  const decide = (v: "granted" | "denied") => { setConsent(v); try { localStorage.setItem(KEY, v); } catch {} };
  return (
    <>
      {ready && consent === null && (
        <div className="consent" role="region" aria-label="Preferencias de medición">
          <p>Usamos medición de visitas y campañas solo si lo aceptas. Detalles en el <a href="/aviso-de-privacidad">aviso de privacidad</a>.</p>
          <div className="consent-actions">
            <button type="button" className="btn btn-secondary" onClick={() => decide("denied")}>Rechazar</button>
            <button type="button" className="btn btn-primary" onClick={() => decide("granted")}>Aceptar</button>
          </div>
        </div>
      )}
      {consent === "granted" && HAS_GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
          <Script id="naatia-ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(GA)});`}</Script>
        </>
      )}
      {consent === "granted" && HAS_PIXEL && (
        <Script id="naatia-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(PIXEL)});fbq('track','PageView');`}</Script>
      )}
    </>
  );
}
