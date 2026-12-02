import Link from "next/link";
import type { Metadata } from "next";
import CallbackForm from "@/components/CallbackForm";
import Icon from "@/components/Icon";
import { company, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "MAK Security Services Manchester London - SIA Approved",
  description: "SIA Approved Security Services Manchester London and all over UK. Offering a wide range of 24/7 security services .",
  alternates: { canonical: "/" },
};

const slides = [
  "/wp-content/uploads/2019/06/Mak-Security_Services.webp",
  "/wp-content/uploads/2019/08/Mak-Security.webp",
  "/wp-content/uploads/2019/08/Mak_Security_Home.webp",
  "/wp-content/uploads/2019/06/Mak_Security_Services.webp",
];

const benefits = [
  ["Top-class security services", "user"],
  ["Dedicated account managers", "tie"],
  ["24 Hour Control Room facility", "users"],
  ["Latest GPS tracking facility", "globe"],
  ["Rapid response time", "clock"],
  ["Same day setup", "check"],
  ["Real time incident report", "clipboard"],
  ["Around the clock service", "clock"],
];

const why = [
  "Top-class security services", "Latest GPS tracking facility", "Dedicated account managers", "Rapid response time",
  "Around the clock service", "Real-time incident reports", "Same day setup", "SIA approved company since 2009",
  "24-hour manned control room", "Always use cutting edge technology", "Pre start shift check calls", "Bespoke services",
  "Cost-Effective Solutions", "Experienced management team with over 50 years experience in the security industry.",
  "Management team with over 30 years of front line Police experience working for the Greater Manchester Police.",
];

const accreditations = [
  { src: "/wp-content/uploads/2019/06/SIA-Logo.webp", alt: "SIA Approved Contractor", href: company.siaLink },
  { src: "/wp-content/uploads/2019/06/ICO-logo.webp", alt: "ICO registered", href: "https://ico.org.uk/" },
  { src: "/wp-content/uploads/2024/08/3-2.webp", alt: "NASDU", href: undefined },
  { src: "/wp-content/uploads/2024/08/5-1.webp", alt: "Cyber Essentials certified", href: "https://registry.blockmarktech.com/certificates/59f21262-6037-4f93-ad09-cba583811ca2/" },
  { src: "/wp-content/uploads/2019/06/Safe-Contractor.webp", alt: "SafeContractor approved", href: "https://www.safecontractor.com/" },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-label="Introduction">
        {slides.map((src, i) => (
          <img key={src} className="hero-slide" src={src} srcSet={`${src.replace(".webp", "-800.webp")} 800w, ${src} 1920w`} sizes="100vw" alt="" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} style={{ animationDelay: `${i * 6}s` }} />
        ))}
        <div className="hero-text">
          <h1>Looking for a professional security service?</h1>
          <p className="hero-sub">MAK Security is a leading security services company based in Manchester &amp; Liverpool</p>
          <p className="hero-sub2">Serving commercial &amp; domestic clients across the North West</p>
          <div className="hero-ctas">
            <a className="btn-red" href={company.phoneHref}>CALL - {company.phone}</a>
            <Link className="btn-outline" href="/contact-us/">CONTACT US</Link>
          </div>
        </div>
      </section>

      <section className="sia-band">
        <div className="container sia-inner">
          <a href={company.siaLink} target="_blank" rel="noopener">
            <img src="/wp-content/uploads/2019/11/SIA-Approved-Contractor-300x298.webp" alt="SIA Approved Contractor" width="150" height="149" />
          </a>
          <div>
            <h2 className="red-title">Sia Approved Security Experts</h2>
            <p className="sia-sub">Proudly servicing clients in Manchester, Liverpool,<br />and the North West!</p>
          </div>
        </div>
      </section>

      <CallbackForm />

      <section className="about container">
        <img src="/wp-content/uploads/2019/06/Mak-Security-Van.webp" alt="Mak Security Van" width="1024" height="704" loading="lazy" />
        <div>
          <h2 className="red-title">About MAK Security</h2>
          <p>MAK Security Services implements new ways to improve business continuity, remove service disruptions and proactively locates problems before they escalate. A proactive, continuous approach along with having the knowledge gained through experience is the only way a company can measure and improve their network security posture.</p>
          <h3>Accredited Services For You</h3>
          <p>MAK Security is an SIA approved company for <Link href="/manned-guarding/">Security Guarding</Link> &amp; <Link href="/key-holding/">Key Holding</Link> and has been since its inception in 2009. MAK is ISO900, ISO14001 and BS 7984:2020 registered and holds accreditation with the Safe Contractor to enhance health and safety procedures and fill maximum employers and public liability insurance. MAK has a management team that consists of over 50 years of experience in the Security Industry. So, rest assured you&apos;re in great hands with MAK Security.</p>
          <p>MAK’s portfolio of clients and services is always increasing but we are more concerned about retaining our clients through simple hard work and this is what differentiates MAK from other security companies.</p>
        </div>
      </section>

      <section className="process container">
        <div><span className="icon"><Icon name="map" size={46} /></span><h3>#1 Site<br />Visit</h3><p>Request a <Link href="/contact-us/">free no obligation quotation</Link>. We will complete a full site survey, risk assessment and discuss your security requirements.</p></div>
        <div><span className="icon"><Icon name="handshake" size={46} /></span><h3>#2 Service Delivery</h3><p>Complete the installation (CCTV or patrol systems) or onsite training (manned guarding/mobile services) before deployment.</p></div>
        <div><span className="icon"><Icon name="headset" size={46} /></span><h3>#3 Friendly Support</h3><p>Throughout the process of service delivery or deployment, a dedicated account manager will be assigned to you and readily available 24/7.</p></div>
      </section>

      <section className="benefits">
        <img className="section-bg" src="/wp-content/uploads/2019/06/Mak-Security-Services-1.webp" alt="" loading="lazy" />
        <div className="container benefits-inner">
          <div>
            <h3 className="white-title">The Benefits</h3>
            <ul className="benefit-grid">
              {benefits.map(([label, icon]) => (
                <li key={label}><span className="benefit-icon"><Icon name={icon} /></span>{label}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="why-title">Why choose MAK Security?</h2>
            <hr />
            <p>Based in Manchester - MAK Security is a reputable security services company serving clients across the North West. We are experts in implementing security procedures to proactively prevent theft and crime.</p>
            <ul className="why-list">{why.map((w) => <li key={w}>» {w}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="our-services container">
        <h2 className="red-title center">Our Services</h2>
        <p className="center">We supply and manage trained SIA licensed Security Officers who specialise in <Link href="/manned-guarding/">Manned Security Guarding</Link>, <Link href="/event-security/">Event Security</Link> and Mobile Patrolling - so you can be rest assured that your property is well guarded. We also specialise in the following:</p>
        <div className="tiles">
          {services.map((s) => (
            <Link className="tile" key={s.label} href={s.href}>
              <img src={s.img} alt="" loading="lazy" decoding="async" />
              <span>{s.label.toUpperCase()}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sia-choose">
        <div className="container narrow center">
          <a href={company.siaLink} target="_blank" rel="noopener"><img src="/wp-content/uploads/2021/01/sia-approved-logo-300x222.webp" alt="sia approved contractor" width="110" height="81" loading="lazy" /></a>
          <h2 className="red-title">Choose an SIA approved contractor.</h2>
          <p>When you hire a private security company you have a choice between a government-approved contractor or a company that has not been approved. The Government assesses contractors against 78 different areas of their business. These cover topics as diverse as staff training, financial management, and the company&apos;s health and safety policies. For more information on the SIA Approved Contractor certification please click <a href="https://www.gov.uk/guidance/choosing-an-sia-approved-contractor" target="_blank" rel="noopener">HERE</a>.</p>
        </div>
      </section>

      <section className="director container">
        <h2 className="red-title">Director Message</h2>
        <p>&quot;Welcome to the MAK <Link href="/manchester/">Security Manchester</Link> web page. MAK Security aims to ensure a safe environment, in which members of our community can live and work safely. We are part of a generation that believes, understands the security needs and demands of the society around us. Our reputation has been obtained by our meticulous attention to detail, our rigorous training procedures, the relationships we have built with an ever-growing workforce and above all else - customer satisfaction.</p>
        <p>I cannot express my appreciation enough for the progress that we made in recent years, for the hard work, dedication, and delivery to the highest quality of service to our customers by the team at MAK&quot;</p>
      </section>

      <section className="social container center">
        <h2 className="red-title">Mak Security On Social Media</h2>
        <div className="social-icons">
          <a href={company.social.facebook} target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/Facebook-Logo.webp" alt="Mak Security on Facebook" width="60" height="60" loading="lazy" /></a>
          <a href={company.social.instagram} target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/Instagram-Logo.webp" alt="Mak Security on Instagram" width="60" height="60" loading="lazy" /></a>
          <a href={company.social.twitter} target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/Twitter-Logo.webp" alt="Mak Security on Twitter" width="60" height="60" loading="lazy" /></a>
          <a href={company.social.linkedin} target="_blank" rel="noopener"><img src="/wp-content/uploads/2019/10/LinkedIn-Logo.webp" alt="Mak Security on LinkedIn" width="60" height="60" loading="lazy" /></a>
        </div>
      </section>

      <section className="accreditations container center">
        <h2 className="red-title">Accreditations</h2>
        <div className="accred-logos">
          {accreditations.map((a) => {
            const img = <img src={a.src} alt={a.alt} loading="lazy" />;
            return a.href ? <a key={a.src} href={a.href} target="_blank" rel="noopener">{img}</a> : <span key={a.src}>{img}</span>;
          })}
        </div>
        <p className="small">MAK Integrated Services holds SIA approved contractor status for the provision of Security Guarding and Key Holding Services.</p>
      </section>
    </>
  );
}
