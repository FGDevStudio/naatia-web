"use client";
// Atribución de campañas y medición de clics de contacto.
// Un clic hacia WhatsApp o Instagram es una intención de contacto, nunca una venta ni un cliente.

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORE = "naatia_utm";
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

export function captureUtm(): Utm {
  let saved: Utm = {};
  try { saved = JSON.parse(sessionStorage.getItem(STORE) || "{}"); } catch {}
  try {
    const q = new URLSearchParams(window.location.search);
    const fresh: Utm = {};
    for (const k of UTM_KEYS) { const v = q.get(k); if (v) fresh[k] = v.slice(0, 80); }
    if (Object.keys(fresh).length) { saved = fresh; sessionStorage.setItem(STORE, JSON.stringify(fresh)); }
  } catch {}
  return saved;
}

export function utmReference(utm: Utm) {
  const parts = [utm.utm_source, utm.utm_campaign].filter(Boolean);
  return parts.length ? " (Ref: " + parts.join("/") + ")" : "";
}

type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void; dataLayer?: unknown[] };

export function trackContactClick(detail: { placement: string; channel: string; package?: string; demo?: string }) {
  const utm = captureUtm();
  const payload = { ...detail, ...utm };
  try {
    const w = window as W;
    w.dataLayer?.push({ event: "contact_click", ...payload });
    w.gtag?.("event", "contact_click", payload);
    w.fbq?.("trackCustom", "ContactClick", payload);
  } catch {}
}
