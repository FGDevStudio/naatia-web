import type { MetadataRoute } from "next";
import { SITE_URL, demos } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...demos.map((d) => "/demostraciones/" + d.slug), "/aviso-de-privacidad", "/terminos-y-condiciones"];
  return paths.map((path) => ({ url: SITE_URL + path, changeFrequency: "monthly" as const, priority: path === "" ? 1 : path.startsWith("/demostraciones") ? 0.6 : 0.3 }));
}
