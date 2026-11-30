"use client";
import { useEffect, useState } from "react";
import { contactUrl, CONTACT_CHANNEL } from "@/lib/site";
import { captureUtm, trackContactClick, utmReference } from "@/lib/track";

// Enlace de contacto reutilizable: arma el mensaje, añade la referencia de campaña
// y registra el clic como intención de contacto.
export default function ContactLink({ message, placement, pkg, demo, className, children }: { message: string; placement: string; pkg?: string; demo?: string; className?: string; children: React.ReactNode }) {
  const [ref, setRef] = useState("");
  useEffect(() => { setRef(utmReference(captureUtm())); }, []);
  return (
    <a className={className} href={contactUrl(message + ref)} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick({ placement, channel: CONTACT_CHANNEL, package: pkg, demo })}>
      {children}
    </a>
  );
}
