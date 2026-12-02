import type { MetadataRoute } from "next";
import { allSlugs, getPage } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1 },
    { url: `${SITE_URL}/news/`, lastModified: now, priority: 0.6 },
    ...allSlugs().map((s) => {
      const p = getPage(s)!;
      return { url: `${SITE_URL}/${s}/`, lastModified: p.date ? new Date(p.date) : now, priority: p.date ? 0.5 : 0.8 };
    }),
  ];
}
