import Link from "next/link";
import { socialLinks, packages, photos, HAS_WHATSAPP, CONTACT_LABEL, type PhotoKey } from "@/lib/site";
import ContactLink from "@/components/ContactLink";

export default function Footer({ credits = [] }: { credits?: PhotoKey[] }) {
  const used = Array.from(new Set(credits)).map((k) => photos[k]);
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="wordmark" href="/" aria-label="Naatia, inicio">
            <img src="/logo-naatia-192.webp" alt="" width={56} height={56} loading="lazy" />
            <span>Naatia</span>
          </Link>
          <p>Estudio de desarrollo web para pequeñas y medianas empresas. Atendemos en línea a todo México.</p>
        </div>
        <div>
          <h2 className="footer-head">Servicios</h2>
          <ul>{packages.map((p) => <li key={p.id}><Link href={`/?paquete=${p.id}#cotizar`}>{p.name}</Link></li>)}<li><Link href="/#mantenimiento">Mantenimiento</Link></li></ul>
        </div>
        <div>
          <h2 className="footer-head">Navegación</h2>
          <ul>
            <li><Link href="/#demostraciones">Portafolio</Link></li>
            <li><Link href="/#precios">Precios</Link></li>
            <li><Link href="/#proceso">Proceso</Link></li>
            <li><Link href="/#preguntas">Preguntas frecuentes</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-head">Contacto</h2>
          <ul>
            <li><ContactLink message="Hola Naatia, quiero información sobre una página web." placement="footer">{HAS_WHATSAPP ? "WhatsApp" : "Instagram"}</ContactLink></li>
            {socialLinks.filter((s) => HAS_WHATSAPP || s.name !== "Instagram").map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}
            <li><Link href="/aviso-de-privacidad">Aviso de privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones">Términos</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} Naatia. Precios en MXN, más IVA. Contacto por {CONTACT_LABEL}.</p>
        {used.length > 0 && (
          <p className="credits" data-credits>
            Fotografías de Wikimedia Commons:{" "}
            {used.map((p, i) => <span key={p.src}>{i > 0 && ", "}<a href={p.url} target="_blank" rel="noopener noreferrer">{p.credit}</a> ({p.license})</span>)}.
          </p>
        )}
      </div>
    </footer>
  );
}
