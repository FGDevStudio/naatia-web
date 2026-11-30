import {SITE_URL,socialLinks,packages} from "@/lib/site";
export default function StructuredData(){
 const schema={"@context":"https://schema.org","@type":"Organization",name:"Naatia",url:SITE_URL,logo:SITE_URL+"/logo-naatia.png",description:"Estudio de desarrollo web para negocios en México.",sameAs:socialLinks.map(s=>s.href),areaServed:{"@type":"Country",name:"México"},hasOfferCatalog:{"@type":"OfferCatalog",name:"Servicios de desarrollo web",itemListElement:packages.map(p=>({"@type":"Offer",price:p.price,priceCurrency:"MXN",description:(p.id==="catalog"?"Desde ":"")+"Precio base sin IVA",itemOffered:{"@type":"Service",name:p.name,description:p.description}}))}};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>;
}
