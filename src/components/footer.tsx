import { profile } from "../content/portfolio";

export function Footer() {
  return <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span><span>DESIGNED & BUILT WITH PURPOSE</span><a href="#top">BACK TO TOP ↑</a></div></footer>;
}
