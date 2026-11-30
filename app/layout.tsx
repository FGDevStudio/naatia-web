import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import Analytics from "@/components/Analytics";
import StructuredData from "@/components/StructuredData";
import "./globals.css";
import { SITE_URL, LOWEST_PRICE, mxn } from "@/lib/site";

const display = Gloock({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-gloock" });
const body = Hanken_Grotesk({ weight: ["400", "600"], subsets: ["latin"], display: "swap", variable: "--font-hanken" });

const description = `Estudio de desarrollo web para pymes de México. Páginas profesionales desde ${mxn(LOWEST_PRICE)} MXN + IVA, precios publicados y cotización directa.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Naatia | Páginas web profesionales para negocios en México", template: "%s | Naatia" },
  description,
  openGraph: { type: "website", locale: "es_MX", siteName: "Naatia", title: "Naatia | Páginas web profesionales para tu negocio", description, url: SITE_URL, images: [{ url: "/og-naatia.png", width: 1200, height: 630, alt: "Naatia, estudio de desarrollo web" }] },
  twitter: { card: "summary_large_image", title: "Naatia | Páginas web profesionales", description, images: ["/og-naatia.png"] },
  icons: { icon: "/icon-48.png", apple: "/apple-touch-icon.png" },
  robots: { index: true, follow: true }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0d1514" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#contenido">Ir al contenido</a>
        {children}
        <Analytics />
        <StructuredData />
      </body>
    </html>
  );
}
