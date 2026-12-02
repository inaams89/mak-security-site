import Link from "next/link";
import { company, footerTopPages, legalLinks, testimonials } from "@/lib/site";
import { newsPosts, formatDate } from "@/lib/content";

export function Testimonials() {
  const loop = [...testimonials, ...testimonials];
  return (
    <section className="testimonials" aria-label="Testimonials">
      <div className="testimonials-track">
        {loop.map((t, i) => (
          <figure className="testimonial" key={i} aria-hidden={i >= testimonials.length}>
            <img src="/wp-content/uploads/2019/06/Reviews-Thumbs-Up-60x60.webp" alt="" width="40" height="40" loading="lazy" />
            <blockquote>{t.quote}</blockquote>
            <figcaption><em>{t.name}</em><strong>{t.org}</strong></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <p className="cta-label">CALL US</p>
      <a className="cta-phone" href={company.phoneHref}>{company.phone}</a>
      <p className="cta-or">Or</p>
      <Link className="btn-red" href="/contact-us/">CONTACT US</Link>
    </section>
  );
}

export default function Footer() {
  const posts = newsPosts().slice(0, 3);
  return (
    <>
      <Testimonials />
      <CtaBand />
      <footer className="site-footer">
        <div className="container footer-cols">
          <div>
            <h4>Get In Touch</h4>
            <address>
              <strong>MAK Security Head Office</strong><br />
              Manor House<br />Manor Street<br />Manchester<br />M34 5JG<br />
              <a href={company.phoneHref}>☎ {company.phone}</a><br />
              <a href={`mailto:${company.email}`}>✉ {company.email}</a>
            </address>
            <div className="footer-social">
              <a href={company.social.facebook} aria-label="Facebook" target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/Facebook-Logo.webp" alt="" width="26" height="26" loading="lazy" /></a>
              <a href={company.social.twitter} aria-label="Twitter" target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/Twitter-Logo.webp" alt="" width="26" height="26" loading="lazy" /></a>
              <a href={company.social.instagram} aria-label="Instagram" target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/Instagram-Logo.webp" alt="" width="26" height="26" loading="lazy" /></a>
              <a href={company.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/LinkedIn-Logo.webp" alt="" width="26" height="26" loading="lazy" /></a>
            </div>
          </div>
          <div>
            <h4>Top Pages</h4>
            <ul className="footer-links">
              {footerTopPages.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>News/Updates</h4>
            <ul className="footer-news">
              {posts.map((p) => (
                <li key={p.slug}>
                  {p.image && <img src={p.image} alt="" width="40" height="40" loading="lazy" />}
                  <div><Link href={`/${p.slug}/`}>{p.h1}</Link><small>{formatDate(p.date!)}</small></div>
                </li>
              ))}
            </ul>
            <Link className="btn-red block" href="/newsletter/">JOIN OUR NEWSLETTER</Link>
          </div>
        </div>
        <nav className="legal" aria-label="Legal">
          {legalLinks.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <p className="copyright">© {new Date().getFullYear()} Mak Security Services | Company Number: {company.companyNumber} - Registered in England and Wales</p>
      </footer>
    </>
  );
}
