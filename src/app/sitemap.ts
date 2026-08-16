import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/check", "/states", "/calculator", "/roadmap", "/examples", "/plan", "/concierge", "/resources", "/ops", "/privacy", "/terms", "/accessibility"];
  return routes.map((url) => ({ url: "https://keiway.vercel.app" + url, lastModified: new Date() }));
}
