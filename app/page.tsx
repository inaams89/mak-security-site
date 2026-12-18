import Link from "next/link";
import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./home.css";
import CallbackForm from "@/components/CallbackForm";
import { company } from "@/lib/site";
import { newsPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "MAK Security Services Manchester London - SIA Approved",
  description: "SIA Approved Security Services Manchester London and all over UK. Offering a wide range of 24/7 security services .",
  alternates: { canonical: "/" },
};

// Every line below comes from MAK's own published pages. Do not add claims that aren't there.
const services = [
  { name: "Manned guarding", href: "/manned-guarding/", text: "SIA licensed officers for commercial, construction, retail, residential and empty sites." },
  { name: "Key holding and alarm response", href: "/key-holding/", text: "We hold your keys and go to your premises when the alarm goes off, day or night." },
  { name: "Mobile patrols", href: "/mobile-security-manchester/", text: "Marked vehicles checking your site through the night." },
  { name: "Event security", href: "/event-security/", text: "Security staff for events in Manchester, Liverpool and the North West." },
  { name: "CCTV", href: "/cctv/", text: "Camera systems chosen for your site, from simple set-ups to bespoke ones." },
  { name: "Car park management", href: "/car-park-management/", text: "Enforcement, signage, permits and traffic management for private car parks." },
  { name: "Facility management", href: "/facility-management/", text: "Day-to-day running of commercial and office buildings alongside their security." },
  { name: "Concrete block hire", href: "/concrete-block-hire/", text: "Blocks delivered to close off land and entrances, short or long term." },
  { name: "Court enforcement", href: "/court-enforcement/", text: "Enforcement agents to carry out High Court orders across the North West." },
];

const shift = [
  { title: "A call before every shift", text: "The control room checks each officer is on site and ready before the shift begins." },
  { title: "GPS tracking", text: "We know where officers and patrol vehicles are throughout the shift." },
  { title: "Incident reports as they happen", text: "When something happens on your site, you hear about it straight away." },
  { title: "A control room that never closes", text: "Our Manchester control room is staffed 24 hours a day, every day of the year." },
];

const steps = [
  { img: "/img/home/survey", w: 880, h: 689, alt: "MAK Security warning sign on a fenced site in Manchester", title: "We visit your site", text: "A free survey and risk assessment, with no obligation. We walk the site with you and agree what it needs.", link: true },
  { img: "/img/home/site", w: 1000, h: 750, alt: "MAK Security van parked inside a secured yard", title: "We train before we start", text: "Officers are trained on your site before they are deployed. For CCTV or patrol systems, we install first." },
  { img: "/img/home/response", w: 733, h: 550, alt: "MAK Security alarm response vans", title: "One person looks after you", text: "You get a dedicated account manager, available 24/7, for as long as we work for you." },
];

const quotes = [
  { quote: "We have been working with Mak Security for over two years now and we are very pleased with the service we receive. They are reliable, professional and trustworthy.", name: "Nick", org: "GFM" },
  { quote: "In prior years, with the other provider I had to become involved in making security decisions myself. You guys did not require any input from me, which was a change.", name: "Kevin Wright", org: "Pride Bolton" },
  { quote: "Cannot fault the service provided when needed. Fantastic to deal with!", name: "Jo", org: "Loxley Homes" },
];

const areas = [
  { name: "Manchester", href: "/manchester/" },
  { name: "Merseyside", href: "/mersey-side/" },
  { name: "Cheshire", href: "/cheshire/" },
  { name: "Lancashire", href: "/lancashire/" },
  { name: "Staffordshire", href: "/staffordshire/" },
];

const offices = [
  { name: "Manchester, head office", addr: "Manor House, Manor Street, Manchester M34 5JG" },
  { name: "Warrington", addr: "Suite 20d, The Genesis Centre, Birchwood WA3 7BH" },
  { name: "Birmingham", addr: "Guard House, 1142 Stratford Road, Birmingham B28 8AE" },
  { name: "Stoke-on-Trent", addr: "Citibase, Copthall House, King Street ST5 1EL" },
  { name: "Belfast", addr: "19 Arthur Street, Belfast" },
];

const accreditations = [
  { src: "/wp-content/uploads/2019/06/SIA-Logo.webp", alt: "SIA Approved Contractor", href: company.siaLink },
  { src: "/wp-content/uploads/2019/06/Safe-Contractor.webp", alt: "SafeContractor approved", href: "https://www.safecontractor.com/" },
  { src: "/wp-content/uploads/2024/08/5-1.webp", alt: "Cyber Essentials certified", href: "https://registry.blockmarktech.com/certificates/59f21262-6037-4f93-ad09-cba583811ca2/" },
  { src: "/wp-content/uploads/2024/08/3-2.webp", alt: "NASDU" },
  { src: "/wp-content/uploads/2019/06/ICO-logo.webp", alt: "Registered with the ICO", href: "https://ico.org.uk/" },
];

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function Home() {
  const posts = newsPosts().slice(0, 3);
  return (
    <div className="h">
      {/* 1. Opening */}
      <section className="h-hero">
        <div className="h-wrap h-hero__text">
          <h1>Security officers for sites across the North West</h1>
          <div className="h-hero__side">
            <p className="h-lead">SIA approved contractor since 2009, with a Manchester control room staffed 24 hours a day.</p>
            <div className="h-actions">
              <a className="h-btn h-btn--main" href="#quote">Book a free site survey</a>
              <a className="h-btn h-btn--line" href={company.phoneHref}>Call {company.phone}</a>
            </div>
          </div>
        </div>
        <div className="h-wrap">
          <img
            className="h-hero__photo"
            src="/img/home/hero-1300.webp"
            srcSet="/img/home/hero-760.webp 760w, /img/home/hero-1300.webp 1300w"
            sizes="(max-width: 1300px) 100vw, 1240px"
            width={1300}
            height={550}
            alt="A MAK Security officer in hi-vis beside a police officer and the MAK patrol car"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* 2. Services */}
      <section className="h-sec">
        <div className="h-wrap">
          <div className="h-head">
            <h2>What we provide</h2>
            <p className="h-lead">Most clients start with guarding or key holding and add the rest as they need it.</p>
          </div>
          <ul className="h-services">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href}>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Who runs it */}
      <section className="h-sec h-ink">
        <div className="h-wrap h-split">
          <div className="h-split__text">
            <h2>Managed by people who have policed these streets</h2>
            <p className="h-lead">Our management team has more than 30 years of front-line experience with Greater Manchester Police, and over 50 years in the security industry.</p>
            <p>Every officer is SIA licensed and vetted to BS 7858. Before they start on any site, they are trained by our SIA level 3 trainer and our in-house training manager.</p>
          </div>
          <img className="h-split__photo" src="/img/home/supervisor-440.webp" width={440} height={550} alt="A MAK Security supervisor in a hi-vis vest beside a police officer" loading="lazy" decoding="async" />
        </div>
      </section>

      {/* 4. How it starts */}
      <section className="h-sec">
        <div className="h-wrap">
          <div className="h-head">
            <h2>How we start on your site</h2>
          </div>
          <ol className="h-steps">
            {steps.map((s) => (
              <li key={s.title}>
                <img src={`${s.img}-560.webp`} srcSet={`${s.img}-560.webp 560w, ${s.img}-${s.w}.webp ${s.w}w`} sizes="(max-width: 900px) 100vw, 520px" width={s.w} height={s.h} alt={s.alt} loading="lazy" decoding="async" />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.link && <a className="h-text-link" href="#quote">Book your free survey</a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Every shift */}
      <section className="h-sec h-tint">
        <div className="h-wrap h-shift">
          <div className="h-head">
            <h2>What happens on every shift</h2>
            <p className="h-lead">The same checks run on every site, whether it has one officer or twenty.</p>
          </div>
          <dl>
            {shift.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6. Approved contractor */}
      <section className="h-sec">
        <div className="h-wrap h-approved">
          <div>
            <h2>Approved by the SIA since 2009</h2>
            <p className="h-lead">The government checks approved contractors against 78 areas of their business, from staff training to finances and health and safety.</p>
            <p>We hold approved contractor status for security guarding and key holding. You can check it on the <a href={company.siaLink} target="_blank" rel="noopener">SIA public register</a>.</p>
          </div>
          <ul className="h-logos" aria-label="Accreditations">
            {accreditations.map((a) => (
              <li key={a.src}>
                {a.href ? (
                  <a href={a.href} target="_blank" rel="noopener"><img src={a.src} alt={a.alt} loading="lazy" decoding="async" /></a>
                ) : (
                  <img src={a.src} alt={a.alt} loading="lazy" decoding="async" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Clients */}
      <section className="h-sec h-ink">
        <div className="h-wrap">
          <div className="h-head">
            <h2>What clients say</h2>
          </div>
          <div className="h-quotes">
            {quotes.map((q, i) => (
              <figure key={q.name} className={i === 0 ? "h-quote h-quote--lead" : "h-quote"}>
                <blockquote>{q.quote}</blockquote>
                <figcaption>{q.name}, {q.org}</figcaption>
              </figure>
            ))}
          </div>
          <Link className="h-text-link h-text-link--light" href="/testimonials/">Read more from clients</Link>
        </div>
      </section>

      {/* 8. Where */}
      <section className="h-sec">
        <div className="h-wrap h-where">
          <div>
            <h2>Where we work</h2>
            <p className="h-lead">Based in Manchester and covering the North West, with regional offices across the UK.</p>
            <ul className="h-areas">
              {areas.map((a) => <li key={a.href}><Link href={a.href}>{a.name}</Link></li>)}
            </ul>
          </div>
          <ul className="h-offices">
            {offices.map((o) => (
              <li key={o.name}><strong>{o.name}</strong><span>{o.addr}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. News */}
      <section className="h-sec h-tint">
        <div className="h-wrap">
          <div className="h-head h-head--row">
            <h2>Security news</h2>
            <Link className="h-text-link" href="/news/">All news</Link>
          </div>
          <ul className="h-news">
            {posts.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.date}>{fmtDate(p.date!)}</time>
                <Link href={`/${p.slug}/`}>{p.h1}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. Close */}
      <section className="h-sec h-close" id="quote">
        <div className="h-wrap h-close__grid">
          <div>
            <h2>Book a free site survey</h2>
            <p className="h-lead">Leave your details and we will call you back to arrange a visit. Or call us now on <a href={company.phoneHref}>{company.phone}</a>.</p>
          </div>
          <CallbackForm variant="panel" />
        </div>
      </section>
    </div>
  );
}
