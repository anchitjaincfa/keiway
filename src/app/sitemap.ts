import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl().toString().replace(/\/$/, "");
  const routes = ["/", "/check", "/states", "/calculator", "/roadmap", "/examples", "/plan", "/concierge", "/resources", "/ops", "/privacy", "/terms", "/accessibility"];
  return routes.map((path) => ({ url: origin + path, lastModified: new Date() }));
}
