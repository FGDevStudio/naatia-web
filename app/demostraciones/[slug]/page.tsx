import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demos, SITE_URL } from "@/lib/site";
import Dental from "@/components/demos/Dental";
import Constructora from "@/components/demos/Constructora";
import Contable from "@/components/demos/Contable";
import Inmobiliaria from "@/components/demos/Inmobiliaria";
import Taller from "@/components/demos/Taller";
import Restaurante from "@/components/demos/Restaurante";
import "../demos.css";

type Props = { params: Promise<{ slug: string }> };
const views: Record<string, () => React.ReactElement> = {
  "clinica-dental": Dental,
  constructora: Constructora,
  "despacho-contable": Contable,
  inmobiliaria: Inmobiliaria,
  "taller-automotriz": Taller,
  restaurante: Restaurante
};

export const dynamicParams = false;
export function generateStaticParams() { return demos.map((d) => ({ slug: d.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const demo = demos.find((d) => d.slug === slug);
  if (!demo) return { title: "Demostración no encontrada" };
  return {
    title: `Demostración de página web para ${demo.sector.toLowerCase()}`,
    description: `Ejemplo navegable de Naatia para ${demo.sector.toLowerCase()}. ${demo.name} es un negocio ficticio creado para mostrar el estilo; no es un cliente.`,
    alternates: { canonical: `${SITE_URL}/demostraciones/${slug}` }
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const View = views[slug];
  if (!View) notFound();
  return <View />;
}
