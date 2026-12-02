import pagesJson from "@/content/pages.json";

export type Page = {
  slug: string;
  metaTitle: string;
  description: string;
  h1: string;
  html: string;
  date?: string;
};

export const pages = pagesJson as Record<string, Page>;

export function getPage(slug: string): Page | undefined {
  return pages[slug];
}

export function allSlugs(): string[] {
  return Object.keys(pages);
}

const POST_IMAGES: Record<string, string> = {
  "news/building-safer-schools-preparing-for-the-new-security-landscape": "/wp-content/uploads/2026/06/ChatGPT-Image-Jun-12-2026-03_31_04-PM-150x150.webp",
  "news/uk-national-threat-level-raised-to-severe": "/wp-content/uploads/2026/05/Screenshot_2026-05-08_at_15.07.27-removebg-preview-300x216.webp",
  "news/martyns-law-a-new-era-of-public-protection-in-the-uk": "/wp-content/uploads/2025/07/Martyns-Law-2-2-300x300.webp",
};

export function newsPosts() {
  return Object.values(pages)
    .filter((p) => p.slug.startsWith("news/") && p.date)
    .sort((a, b) => (b.date! > a.date! ? 1 : -1))
    .map((p) => ({ ...p, image: POST_IMAGES[p.slug] }));
}

export function excerpt(html: string, len = 180) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > len ? text.slice(0, len).replace(/\s\S*$/, "") + "…" : text;
}

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }).toUpperCase();
}
