import Link from "next/link";
import { demos, packages, mxn, photos, type PhotoKey } from "@/lib/site";
import ContactLink from "@/components/ContactLink";

// Marco común de cada demostración: aviso de demo, llamada a contratar un sitio similar
// y créditos de fotografías. Cada demo aporta su propia identidad dentro de `children`.
export default function DemoShell({ slug, theme, credits, children }: { slug: string; theme: string; credits: PhotoKey[]; children: React.ReactNode }) {
  const demo = demos.find((d) => d.slug === slug)!;
  const pkg = packages.find((p) => p.id === demo.package)!;
  return (
    <div className={`demo ${theme}`}>
      <div className="demo-ribbon" role="note">
        <p>Demostración ficticia hecha por Naatia. {demo.name} no existe: no se agendan citas ni se reciben pedidos o pagos.</p>
        <Link href="/#demostraciones">Volver a Naatia</Link>
      </div>
      <main id="contenido">{children}</main>
      <aside className="demo-hire" aria-labelledby="demo-hire-title">
        <div className="demo-hire-inner">
          <h2 id="demo-hire-title">¿Quieres un sitio así para tu {demo.sector.toLowerCase()}?</h2>
          <p>Naatia lo adapta a tu marca, tus fotos y tus servicios. Un sitio como este entra en {pkg.name}: {mxn(pkg.price)} MXN + IVA.</p>
          <div className="demo-hire-actions">
            <Link className="demo-hire-btn" href={`/?paquete=${pkg.id}&ejemplo=${slug}#cotizar`}>Cotizar un sitio similar</Link>
            <ContactLink className="demo-hire-link" message={`Hola Naatia, vi la demostración de ${demo.sector.toLowerCase()} y quiero algo similar para mi negocio.`} placement="demo" pkg={pkg.id} demo={slug}>Escribir a Naatia</ContactLink>
          </div>
        </div>
      </aside>
      <footer className="demo-foot">
        <p>Sitio de demostración de <Link href="/">Naatia</Link>. Nombres, datos, menús y precios son ilustrativos.</p>
        <p data-credits>Fotografías de Wikimedia Commons: {Array.from(new Set(credits)).map((k, i) => { const p = photos[k]; return <span key={k}>{i > 0 && ", "}<a href={p.url} target="_blank" rel="noopener noreferrer">{p.credit}</a> ({p.license})</span>; })}.</p>
      </footer>
    </div>
  );
}

export function Photo({ k, alt, className, priority = false, sizes }: { k: PhotoKey; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const p = photos[k];
  const small = p.src.replace("-1920.webp", "-800.webp");
  return <img className={className} src={p.src} srcSet={`${small} 800w, ${p.src} 1600w`} sizes={sizes || "(max-width: 60rem) 100vw, 50vw"} alt={alt} width={p.w} height={p.h} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />;
}
