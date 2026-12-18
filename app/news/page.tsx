import type { Metadata } from "next";
import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { Testimonials, CtaBand } from "@/components/Footer";
import { newsPosts, excerpt, formatDate } from "@/lib/content";

export const metadata: Metadata = {
  title: "News Updates By Mak Security Manchester - Articles, News & Views",
  description: "Security news, guidance and updates from MAK Security Services, SIA approved security company in Manchester and the North West.",
  alternates: { canonical: "/news/" },
};

export default function News() {
  const posts = newsPosts();
  return (
    <>
      <section className="page-header">
        <img className="section-bg" src="/wp-content/uploads/2019/06/Mak-Security-Header.webp" srcSet="/wp-content/uploads/2019/06/Mak-Security-Header-800.webp 800w, /wp-content/uploads/2019/06/Mak-Security-Header.webp 1920w" sizes="100vw" alt="" fetchPriority="high" />
        <div className="container"><h1>News</h1></div>
      </section>
      <CallbackForm />
      <div className="container news-list">
        {posts.map((p) => (
          <article key={p.slug} className="news-card">
            {p.image && <Link href={`/${p.slug}/`} aria-label={p.h1}><img src={p.image} alt="" loading="lazy" /></Link>}
            <div>
              <h2><Link href={`/${p.slug}/`}>{p.h1}</Link></h2>
              <small>{formatDate(p.date!)}</small>
              <p>{excerpt(p.html)}</p>
              <Link className="read-more" href={`/${p.slug}/`}>Read more »</Link>
            </div>
          </article>
        ))}
      </div>
      <Testimonials />
      <CtaBand />
    </>
  );
}
