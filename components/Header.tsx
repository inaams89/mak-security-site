"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { company, nav, threatLevel, type NavItem } from "@/lib/site";

function Menu({ items, depth = 0, path }: { items: NavItem[]; depth?: number; path: string }) {
  return (
    <ul className={depth === 0 ? "menu" : "submenu"}>
      {items.map((item) => (
        <li key={item.label + item.href} className={item.children ? "has-children" : undefined}>
          <Link href={item.href} aria-current={depth === 0 && (item.href === path || item.children?.some((c) => c.href === path)) ? "page" : undefined}>{item.label}</Link>
          {item.children && <Menu items={item.children} depth={depth + 1} path={path} />}
        </li>
      ))}
    </ul>
  );
}

export default function Header() {
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <a href="https://www.mi5.gov.uk/threat-levels" target="_blank" rel="noopener">
            <span aria-hidden>◉</span> UK Threat Level - {threatLevel.level} - {threatLevel.text}
          </a>
          <a href={`mailto:${company.email}`}>✉ {company.email}</a>
          <span>
            <a href={company.social.facebook} target="_blank" rel="noopener">Facebook</a> |{" "}
            <a href={company.social.twitter} target="_blank" rel="noopener">Twitter</a> |{" "}
            <a href={company.social.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          </span>
        </div>
      </div>
      <div className="mainbar">
        <div className="container mainbar-inner">
          <Link href="/" className="logo" aria-label="MAK Security Services home">
            <img src="/wp-content/uploads/2019/06/Mak-Security-Logo.webp" alt="MAK Security Services" width="250" height="50" fetchPriority="high" />
          </Link>
          <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-label="Open menu" />
          <label htmlFor="nav-toggle" className="nav-burger" aria-hidden>
            <span /><span /><span />
          </label>
          <nav aria-label="Main">
            <Menu items={nav} path={path} />
          </nav>
          <a className="header-phone" href={company.phoneHref}>{company.phone}</a>
        </div>
      </div>
    </header>
  );
}
