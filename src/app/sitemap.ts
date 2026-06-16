import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Für den statischen Export (GitHub Pages) als statische Datei generieren.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1, freq: "weekly" as const },
    { path: "/speisekarte", priority: 0.9, freq: "weekly" as const },
    { path: "/fischtheke", priority: 0.8, freq: "weekly" as const },
    { path: "/ueber-uns", priority: 0.6, freq: "monthly" as const },
    { path: "/galerie", priority: 0.6, freq: "monthly" as const },
    { path: "/kontakt", priority: 0.8, freq: "monthly" as const },
  ];

  const now = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));
}
