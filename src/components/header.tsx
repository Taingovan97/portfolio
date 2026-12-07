import { ArrowUpRight } from "./icons";
import { navigation, profile } from "../content/portfolio";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Tai Ngo, back to top"><span className="brand-mark">T<span>.</span></span><span className="brand-name">TAI NGO</span></a>
        <nav className="header-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="header-contact" href={`mailto:${profile.email}`}>Let&apos;s talk <ArrowUpRight /></a>
      </div>
    </header>
  );
}
