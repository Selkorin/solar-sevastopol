import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { cities, services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || site.url;
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...services.map((item) => ({ url: `${base}/${item.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: .85 })),
    ...articles.map((item) => ({ url: `${base}/${item.slug}/`, lastModified: item.dateModified, changeFrequency: "monthly" as const, priority: .8 })),
    ...cities.map((item) => ({ url: `${base}/${item.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: .75 })),
    { url: `${base}/kontakty/`, lastModified: now, changeFrequency: "monthly", priority: .7 } as const,
  ];
}
