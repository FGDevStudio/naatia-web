import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { packages, mxn, withIva, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Términos y condiciones", description: "Condiciones comerciales de los servicios de desarrollo web de Naatia.", alternates: { canonical: SITE_URL + "/terminos-y-condiciones" } };

export default function Terms() {
  return (
    <>
      <Header />
      <main id="contenido" className="legal">
        <div className="container legal-body">
          <h1>Términos y condiciones</h1>
          <p>Las cotizaciones de Naatia son propuestas comerciales sujetas a la confirmación del alcance y a su aceptación por escrito. Los precios publicados están en pesos mexicanos (MXN) y se muestran antes de IVA; el total con IVA se indica junto a cada paquete.</p>
          <h2>Paquetes</h2>
          {packages.map((p) => <p key={p.id}><strong>{p.name}:</strong> {p.from ? "desde " : ""}{mxn(p.price)} + IVA ({p.from ? "desde " : ""}{mxn(withIva(p.price), true)} con IVA). {p.payment}. Entrega estimada de {p.time}.</p>)}
          <h2>Contratación y pagos</h2>
          <p>Se solicita un anticipo del 60% para comenzar. El 40% restante se liquida después de aprobar el proyecto y antes de su publicación definitiva. Puedes revisar una versión de demostración antes de liquidar.</p>
          <p>Los plazos comienzan después de recibir el anticipo, la información completa, los textos, el logotipo cuando exista, las fotografías, los accesos necesarios y la confirmación del alcance.</p>
          <h2>Modificaciones</h2>
          <p>Cada ronda de modificaciones corresponde a una lista consolidada de ajustes dentro del alcance acordado. Las modificaciones estructurales, nuevas páginas y funciones adicionales se cotizan por separado.</p>
          <h2>Garantía</h2>
          <p>La garantía de 30 días cubre errores atribuibles al desarrollo original. No incluye cambios de opinión, funciones nuevas ni problemas ocasionados por terceros.</p>
          <h2>Dominio y alojamiento</h2>
          <p>La compra y renovación del dominio se pagan por separado y el dominio queda a nombre del cliente. La configuración técnica inicial está incluida en el desarrollo. Para páginas informativas se prioriza alojamiento estático compatible con uso comercial; cualquier infraestructura de pago, función dinámica, almacenamiento, correo, base de datos o consumo adicional debe ser aprobado y pagado por el cliente. Las tiendas en línea usan el alojamiento de su plataforma, pagado por la persona propietaria de la tienda. No se promete alojamiento gratuito de por vida, almacenamiento ilimitado ni disponibilidad garantizada sin respaldo contractual.</p>
          <h2>Propiedad</h2>
          <p>El cliente es propietario de su dominio y de sus cuentas de infraestructura. Una vez liquidado el proyecto recibe los accesos y entregables acordados. Las bibliotecas, componentes reutilizables, temas y servicios externos conservan sus respectivas condiciones de licencia.</p>
          <h2>Mantenimiento</h2>
          <p>Naatia Care y Naatia Plus son opcionales y mensuales. Los minutos no son acumulables, no existen cambios ilimitados, no incluyen nuevas funcionalidades, atención 24/7, dominios, alojamiento de pago, licencias ni suscripciones externas. No es necesario contratar mantenimiento para conservar la página.</p>
          <h2>Demostraciones</h2>
          <p>Los sitios de ejemplo de este sitio son demostraciones ficticias de diseño. No representan clientes reales ni ofrecen citas, pedidos, servicios ni pagos.</p>
          <p className="legal-status">Este documento es un resumen comercial y se complementa con la propuesta o contrato firmado de cada proyecto.</p>
          <Link href="/" className="btn btn-secondary">Volver al inicio</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
