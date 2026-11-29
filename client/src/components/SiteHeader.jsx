import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#client" aria-label="Rakesh Honawad, home">
        <span className="brand-monogram">RH</span>
        <span className="brand-caption">SIGNAL <i>→</i> SYSTEM</span>
      </a>
      <nav className="header-actions" aria-label="Quick links">
        <a href={portfolio.profile.links.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight aria-hidden="true" />
        </a>
        <a className="header-contact" href="#response">
          Let&apos;s talk <span aria-hidden="true">↘</span>
        </a>
      </nav>
    </header>
  );
}
