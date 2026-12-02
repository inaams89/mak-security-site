export const SITE_URL = "https://www.mak-security.co.uk";

export const company = {
  name: "MAK Security Services",
  legalName: "MAK Integrated Services Ltd",
  phone: "0161 223 7281",
  phoneHref: "tel:01612237281",
  email: "sales@mak-security.co.uk",
  address: { street: "Manor House, Manor Street", locality: "Manchester", postcode: "M34 5JG", country: "GB" },
  companyNumber: "06990809",
  siaLink: "https://www.services.sia.homeoffice.gov.uk/Pages/acs-roac.aspx?contractor=MAINSESC01",
  social: {
    facebook: "https://www.facebook.com/makinteservices/",
    instagram: "https://www.instagram.com/maksecurity/",
    twitter: "https://twitter.com/makinteservices",
    linkedin: "https://www.linkedin.com/company/mak-integrated-services-ltd",
  },
};

// Update this one line when the national threat level changes.
export const threatLevel = { level: "SEVERE", text: "An Attack Is Highly Likely" };

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "Manned Guarding", href: "/manned-guarding/", children: [{ label: "Security Guards Manchester", href: "/security-guards-manchester/" }] },
      {
        label: "Security Guards",
        href: "/security-guards/",
        children: [
          { label: "Security Guards Manchester", href: "/news/security-guards-manchester/" },
          { label: "Security Guards Liverpool", href: "/security-guards-liverpool/" },
        ],
      },
      { label: "Key Holding Services", href: "/key-holding/" },
      { label: "CCTV Security", href: "/cctv/" },
      { label: "Event Security", href: "/event-security/", children: [{ label: "Event Security Manchester", href: "/event-security-manchester/" }] },
      { label: "Mobile Security", href: "/mobile-security-manchester/", children: [{ label: "Mobile Security Manchester", href: "/mobile-security-manchester/" }] },
      { label: "Facility Management", href: "/facility-management/" },
      { label: "Car Park Management", href: "/car-park-management/" },
      { label: "Concrete Block Hire", href: "/concrete-block-hire/" },
      { label: "Court Enforcement", href: "/court-enforcement/" },
    ],
  },
  {
    label: "Areas Covered",
    href: "/areas-covered/",
    children: [
      { label: "Manchester", href: "/manchester/" },
      { label: "Merseyside", href: "/mersey-side/" },
      { label: "Cheshire", href: "/cheshire/" },
      { label: "Lancashire", href: "/lancashire/" },
      { label: "Staffordshire", href: "/staffordshire/" },
    ],
  },
  {
    label: "News",
    href: "/news/",
    children: [
      { label: "Newsletter", href: "/newsletter/" },
      { label: "Testimonials", href: "/testimonials/" },
    ],
  },
  { label: "Contact Us", href: "/contact-us/", children: [{ label: "Job Vacancies", href: "/job-vacancies/" }] },
];

export const services = [
  { label: "Manned Guarding", href: "/manned-guarding/", img: "/wp-content/uploads/2019/06/Manned-Guarding.webp" },
  { label: "Event Security", href: "/event-security/", img: "/wp-content/uploads/2019/06/Event-Security.webp" },
  { label: "CCTV", href: "/cctv/", img: "/wp-content/uploads/2019/06/CCTV.webp" },
  { label: "Key Holding & Alarm Response", href: "/key-holding/", img: "/wp-content/uploads/2019/06/Key-Holding.webp" },
  { label: "Facility Management", href: "/facility-management/", img: "/wp-content/uploads/2019/06/Facility-Management.webp" },
  { label: "Concrete Block Hire", href: "/concrete-block-hire/", img: "/wp-content/uploads/2019/06/Concrete_Block-Hire.webp" },
  { label: "Car Park Management", href: "/car-park-management/", img: "/wp-content/uploads/2019/06/Car-Park-Management.webp" },
  { label: "Court Enforcement", href: "/court-enforcement/", img: "/wp-content/uploads/2019/06/Membership-Processing.webp" },
  // NOTE: /dog-handling/ returns 404 on the live site too — linked to contact until a page exists.
  { label: "Dog Handling", href: "/contact-us/", img: "/wp-content/uploads/2019/08/Dog_Handling.webp" },
];

export const testimonials = [
  { quote: "Had a fantastic experience using MAK security for mobile services. I would definitely recommend.", name: "James Lane", org: "Fantastic Experience" },
  { quote: "We have been working with Mak Security for over two years now and we are very pleased with the service we receive. They are reliable, professional and trustworthy.", name: "Nick", org: "GFM" },
  { quote: "Excellent service from the team of highly experienced management. The service delivery is second to none.", name: "Sam Lane", org: "Excellent Service" },
  { quote: "In prior years, the other provider I had worked with I had to myself become involved in making security decisions which wasn’t appropriate given I am a novice in the field! You guy’s did not require any input from me which was a change 🙂", name: "Kevin Wright", org: "Pride Bolton" },
  { quote: "Cannot fault the service provided when needed. Fantastic to deal with!", name: "Jo", org: "Loxley Homes" },
];

export const footerTopPages = [
  { label: "Services", href: "/services/" },
  { label: "Areas Covered", href: "/areas-covered/" },
  { label: "Key Holding", href: "/key-holding/" },
  { label: "Home Key Holding", href: "/home-key-holding-manchester/" },
  { label: "Commercial Key Holding Services", href: "/commercial-key-holding/" },
  { label: "Key Holding Services Manchester", href: "/key-holding-services-manchester/" },
  { label: "Security Manchester", href: "/news/security-manchester/" },
  { label: "Manned Guarding", href: "/manned-guarding/" },
  { label: "Car Park Management", href: "/car-park-management/" },
  { label: "Facility Management", href: "/facility-management/" },
  { label: "Job Vacancies", href: "/job-vacancies/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Newsletter", href: "/newsletter/" },
];

export const legalLinks = [
  { label: "Home", href: "/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Modern Slavery Statement", href: "/modern-slavery-and-human-trafficking-statement/" },
  { label: "Grievance Policy", href: "/grievance-policy/" },
  { label: "Carbon Reduction Plan", href: "/carbon-reduction-plan/" },
];
