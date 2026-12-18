import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { Testimonials, CtaBand } from "@/components/Footer";
import { allSlugs, getPage, formatDate } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

type Params = { slug: string[] };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allSlugs().map((s) => ({ slug: s.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  if (!page) return {};
  const url = `/${page.slug}/`;
  return {
    title: page.metaTitle,
    description: page.description || undefined,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.description, url, type: page.date ? "article" : "website" },
  };
}

export default async function InnerPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  if (!page) notFound();
  const isPost = !!page.date;

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      ...(isPost ? [{ "@type": "ListItem", position: 2, name: "News", item: `${SITE_URL}/news/` }] : []),
      { "@type": "ListItem", position: isPost ? 3 : 2, name: page.h1, item: `${SITE_URL}/${page.slug}/` },
    ],
  };
  const article = isPost
    ? { "@context": "https://schema.org", "@type": "Article", headline: page.h1, datePublished: page.date, author: { "@type": "Organization", name: "MAK Security Services" }, publisher: { "@id": `${SITE_URL}/#business` }, mainEntityOfPage: `${SITE_URL}/${page.slug}/` }
    : null;

  return (
    <>
      <section className="page-header">
        <img className="section-bg" src="/wp-content/uploads/2019/06/Mak-Security-Header.webp" srcSet="/wp-content/uploads/2019/06/Mak-Security-Header-800.webp 800w, /wp-content/uploads/2019/06/Mak-Security-Header.webp 1920w" sizes="100vw" alt="" fetchPriority="high" />
        <div className="container">
          <h1>{page.h1}</h1>
          {isPost && <p className="post-date">{formatDate(page.date!)} · <Link href="/news/">News</Link></p>}
        </div>
      </section>
      <CallbackForm />
      <article className={`entry container${isPost ? " narrow" : ""}`} dangerouslySetInnerHTML={{ __html: page.html }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article ? [crumbs, article] : crumbs) }} />
      <Testimonials />
      <CtaBand />
    </>
  );
}
