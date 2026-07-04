import type { MetadataRoute } from "next";

const routes = [
  "",
  "/projects",
  "/services",
  "/resume",
  "/blog",
  "/contact",
  "/case-studies",
  "/faqs",
  "/tech-stack",
  "/achievements",
  "/awards",
  "/open-source",
  "/speaking-community",
  "/privacy-policy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://manokaran.dev";

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
