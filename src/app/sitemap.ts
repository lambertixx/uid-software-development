import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Necessário para gerar o arquivo no export estático.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/contato", "/privacidade"].map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
