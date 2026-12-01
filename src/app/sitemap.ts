import type { MetadataRoute } from "next";
import { products } from "@/data/products";

const siteUrl = "https://gracechen.studio";

/**
 * Public, indexable static routes. Admin (`/admin`), API (`/api`), the cart,
 * the internal `/ruler` + `/home-alt` prototypes, and Stripe success pages are
 * intentionally omitted.
 */
const staticRoutes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/shop", changeFrequency: "weekly", priority: 0.9 },
  { path: "/artwork", changeFrequency: "monthly", priority: 0.9 },
  { path: "/painting", changeFrequency: "monthly", priority: 0.7 },
  { path: "/illustration", changeFrequency: "monthly", priority: 0.7 },
  { path: "/textile", changeFrequency: "monthly", priority: 0.7 },
  { path: "/exhibitions", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "yearly", priority: 0.6 },
  { path: "/mail-club", changeFrequency: "monthly", priority: 0.6 },
  { path: "/snailmail", changeFrequency: "monthly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/shop/${product.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}
