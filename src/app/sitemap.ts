import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { products, donorCars } from "@/data/products";
import { vehicleTree } from "@/data/vehicles";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/services",
    "/about",
    "/locations",
    "/contacts",
    "/privacy",
    "/parts",
    "/parts/delivery",
    "/parts/returns",
    "/donor-cars",
    "/cart",
    "/checkout",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path === "/parts" ? 0.95 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productRoutes = products.map((p) => ({
    url: `${base}/parts/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const donorRoutes = donorCars.map((d) => ({
    url: `${base}/donor-cars/${d.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const brandRoutes: MetadataRoute.Sitemap = [];
  for (const make of vehicleTree) {
    brandRoutes.push({
      url: `${base}/parts/${make.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.75,
    });
    for (const model of make.children || []) {
      brandRoutes.push({
        url: `${base}/parts/${make.slug}/${model.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.7,
      });
      for (const generation of model.children || []) {
        brandRoutes.push({
          url: `${base}/parts/${make.slug}/${model.slug}/${generation.slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.65,
        });
      }
    }
  }

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...productRoutes,
    ...donorRoutes,
    ...brandRoutes,
  ];
}
