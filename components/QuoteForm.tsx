"use client";
import {useEffect,useState} from "react";
import {useSearchParams} from "next/navigation";
import {packages,contactUrl,HAS_WHATSAPP,INSTAGRAM} from "@/lib/site";
export default function QuoteForm(){
 const query=useSearchParams();
 const [service,setService]=useState("business");
 useEffect(()=>{const v=query.get("paquete");if(v&&[...packages.map(p=>String(p.id)),"other"].includes(v))setService(v)},[query]);
 const chosen=packages.find(p=>p.id===service);
 const message="Hola Naatia, quiero una cotización para "+(chosen?chosen.name:"un proyecto personalizado")+". Me gustaría conocer los siguientes pasos.";
 const url=contactUrl(message);
 function track(){try{const w=window as typeof window & {gtag?:(...args:unknown[])=>void;fbq?:(...args:unknown[])=>void};w.gtag?.("event","contact_click",{service,channel:HAS_WHATSAPP?"whatsapp":"instagram",utm_source:query.get("utm_source")||"",utm_campaign:query.get("utm_campaign")||""});w.fbq?.("trackCustom","ContactClick",{service,channel:HAS_WHATSAPP?"whatsapp":"instagram"});}catch{}}
 return <div className="quote-form"><div className="form-grid"><label className="full">Servicio de interés<select value={service} onChange={e=>setService(e.target.value)}>{packages.map(p=><option key={p.id} value={p.id}>{p.name} — {p.id==="catalog"?"desde ":""}${p.price.toLocaleString("es-MX")} + IVA</option>)}<option value="other">Otro proyecto / necesito orientación</option></select></label></div>
 <div className="contact-summary"><strong>{chosen?chosen.name:"Proyecto personalizado"}</strong><p>{chosen?chosen.description:"Cuéntanos qué necesitas y te preparamos una propuesta."}</p>{chosen&&<small>Anticipo del 60% al contratar · {chosen.time} de entrega estimada</small>}</div>
 <a className="btn btn-primary form-submit" href={url} onClick={track} target="_blank" rel="noopener noreferrer">{HAS_WHATSAPP?"Cotizar por WhatsApp":"Cotizar por Instagram"} <span>↗</span></a>
 {!HAS_WHATSAPP&&<p className="form-note">Envíanos un mensaje directo a @naatiamx con el nombre del paquete.</p>}
 {HAS_WHATSAPP&&<a className="text-link" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Prefiero Instagram ↗</a>}
 <p className="form-note">Sin compromiso. No solicitamos datos de pago en esta página.</p></div>;
}
