import type { Metadata, Viewport } from "next";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-700.css";
import "@fontsource/lato/latin-900.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, company } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "MAK Security Services Manchester London - SIA Approved", template: "%s" },
  description: "SIA Approved Security Services Manchester London and all over UK. Offering a wide range of 24/7 security services .",
  icons: { icon: "/wp-content/uploads/2020/03/cropped-Mak-Profile-32x32.jpg", apple: "/wp-content/uploads/2020/03/cropped-Mak-Profile-180x180.jpg" },
  openGraph: { siteName: company.name, locale: "en_GB", type: "website" },
};

export const viewport: Viewport = { themeColor: "#ff0600", width: "device-width", initialScale: 1 };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "SecurityService" as const,
  "@id": `${SITE_URL}/#business`,
  name: company.name,
  legalName: company.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/wp-content/uploads/2019/06/Mak-Security-Logo.png`,
  image: `${SITE_URL}/wp-content/uploads/2019/06/Mak-Security-Van.jpg`,
  telephone: "+44 161 223 7281",
  email: company.email,
  address: { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.locality, postalCode: company.address.postcode, addressCountry: "GB" },
  areaServed: ["Manchester", "Liverpool", "Merseyside", "Cheshire", "Lancashire", "Staffordshire", "North West England"],
  openingHours: "Mo-Su 00:00-23:59",
  sameAs: Object.values(company.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </body>
    </html>
  );
}
