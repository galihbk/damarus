import type { MetadataRoute } from "next";

const baseUrl = "https://damarusfood.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/catalog", "/faq", "/privacy", "/terms"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
