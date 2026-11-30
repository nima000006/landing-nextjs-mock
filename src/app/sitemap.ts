import { MetadataRoute } from "next";
import { siteConfig } from "@/configs/seo.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/contact", "/faq", "/our-services"];

  const locales = siteConfig.locales;
  const sitemap: MetadataRoute.Sitemap = [];

  // Generate sitemap for each locale and route
  locales.forEach((locale) => {
    routes.forEach((route) => {
      sitemap.push({
        url: `${siteConfig.domain}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "daily" : "weekly",
        priority: route === "" ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((loc) => [loc, `${siteConfig.domain}/${loc}${route}`])
          ),
        },
      });
    });
  });

  return sitemap;
}
