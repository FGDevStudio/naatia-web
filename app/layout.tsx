import type {Metadata,Viewport} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import StructuredData from "@/components/StructuredData";
import "./globals.css";
import {SITE_URL} from "@/lib/site";
export const metadata:Metadata={metadataBase:new URL(SITE_URL),title:{default:"Naatia | Páginas web profesionales para tu negocio",template:"%s | Naatia"},description:"Diseño de páginas web profesionales para empresas en México. Desde $2,990 MXN + IVA, con dominio estándar y hosting básico por un año en planes seleccionados. Cotiza tu proyecto.",openGraph:{type:"website",locale:"es_MX",siteName:"Naatia",title:"Naatia | Diseño web para negocios en México",description:"Páginas web profesionales desde $2,990 MXN + IVA. Conoce nuestros paquetes y solicita una cotización.",url:SITE_URL},robots:{index:true,follow:true}};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#f9faf8"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body><a className="skip" href="#contenido">Ir al contenido</a><Header/>{children}<Footer/><Analytics/><StructuredData/></body></html>}
