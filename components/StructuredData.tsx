import { SITE_URL, socialLinks, packages, withIva } from "@/lib/site";

// Datos estructurados generados desde lib/site.ts para que nunca difieran de la página.
export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Naatia",
    url: SITE_URL,
    logo: SITE_URL + "/logo-naatia.png",
    image: SITE_URL + "/logo-naatia.png",
    description: "Estudio de desarrollo web para pequeñas y medianas empresas en México.",
    sameAs: socialLinks.map((s) => s.href),
    areaServed: { "@type": "Country", name: "México" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Desarrollo de páginas web",
      itemListElement: packages.map((p) => ({
        "@type": "Offer",
        priceCurrency: "MXN",
        priceSpecification: { "@type": p.from ? "PriceSpecification" : "UnitPriceSpecification", ...(p.from ? { minPrice: p.price } : { price: p.price }), priceCurrency: "MXN", valueAddedTaxIncluded: false },
        description: `${p.from ? "Desde " : ""}${p.price} MXN más IVA (${withIva(p.price).toFixed(2)} MXN con IVA). ${p.payment}.`,
        itemOffered: { "@type": "Service", name: p.name, description: p.audience }
      }))
    }
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
