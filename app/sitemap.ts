import type { MetadataRoute } from "next";

import { serviceCategories, serviceMenu } from "@/lib/content/service-menu";

const routes = ["", "/services", "/promos", "/consultation", "/contact", "/booking", "/auth/login"];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return [
    ...routes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date()
    })),
    ...serviceCategories.map((category) => ({
      url: `${baseUrl}/services/${category.slug}`,
      lastModified: new Date()
    })),
    ...serviceMenu.map((service) => ({
      url: `${baseUrl}/services/${service.categorySlug}/${service.slug}`,
      lastModified: new Date()
    }))
  ];
}
