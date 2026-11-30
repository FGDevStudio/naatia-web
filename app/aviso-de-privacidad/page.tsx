import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { INSTAGRAM, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Aviso de privacidad", description: "Cómo trata Naatia la información de quienes solicitan una cotización.", alternates: { canonical: SITE_URL + "/aviso-de-privacidad" } };

export default function Privacy() {
  return (
    <>
      <Header />
      <main id="contenido" className="legal">
        <div className="container legal-body">
          <h1>Aviso de privacidad</h1>
          <p><strong>Responsable:</strong> Naatia (nombre comercial). La identidad completa, el domicilio y el correo para ejercer derechos ARCO se publicarán aquí antes de recabar datos personales mediante este sitio.</p>
          <h2>Qué datos recaba hoy este sitio</h2>
          <p>Ninguno mediante formularios. Los botones de cotización abren WhatsApp o Instagram, donde tú decides qué compartir; esas plataformas tienen sus propias políticas de privacidad.</p>
          <p>El navegador guarda durante la sesión los parámetros de campaña de la dirección (por ejemplo, utm_source) para añadir una referencia corta al mensaje que tú envías. No se guardan en ningún servidor de Naatia.</p>
          <h2>Medición</h2>
          <p>Si en el futuro se activan Google Analytics o Meta Pixel, solo se cargarán después de que aceptes en el aviso de medición, y podrás rechazarlos.</p>
          <h2>Contacto</h2>
          <p>Para cualquier duda sobre tus datos puedes escribirnos por nuestro <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram oficial</a>.</p>
          <p className="legal-status"><strong>Estado:</strong> borrador informativo. Antes de activar cualquier formulario deberá completarse con los datos del responsable, el medio formal para derechos ARCO, los terceros encargados y los plazos de conservación, conforme a la normativa mexicana aplicable, con revisión legal.</p>
          <Link href="/" className="btn btn-secondary">Volver al inicio</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
