import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Necessário para gerar o arquivo no export estático.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
