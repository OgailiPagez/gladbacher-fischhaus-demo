import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Für den statischen Export (GitHub Pages) als statische Datei generieren.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
