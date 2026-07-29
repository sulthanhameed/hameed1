import type { MetadataRoute } from "next";
import { MENU_CATEGORIES, MENU_ITEMS_BY_CATEGORY } from "@/lib/menuData";

const BASE_URL = "https://raaha-restaurant.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/menu`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/service`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  const categoryPages: MetadataRoute.Sitemap = MENU_CATEGORIES.map((cat) => ({
    url: `${BASE_URL}/menu/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const dishPages: MetadataRoute.Sitemap = [];
  for (const cat of MENU_CATEGORIES) {
    const items = MENU_ITEMS_BY_CATEGORY[cat.slug] || [];
    for (const item of items) {
      dishPages.push({
        url: `${BASE_URL}/menu/${cat.slug}/${item.name.toLowerCase().replace(/\s+/g, "-")}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  }

  return [...staticPages, ...categoryPages, ...dishPages];
}
