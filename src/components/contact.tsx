import { profile } from "../content/portfolio";
import { ArrowUpRight, Download } from "./icons";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal><div className="contact-panel"><div className="contact-orb" /><span className="section-number">05 / CONTACT</span><p className="contact-eyebrow"><span className="status-pulse" /> OPEN TO A CONVERSATION</p><h2>Have something<br /><em>in mind?</em></h2><p className="contact-description">I&apos;d be glad to hear about the systems you&apos;re building and the problems you&apos;re solving.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight /></a><div className="contact-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GITHUB <ArrowUpRight /></a><a href={profile.cv} download>DOWNLOAD CV <Download /></a><a href={`tel:${profile.phone}`}>{profile.phone}</a></div></div></Reveal>
      </div>
    </section>
  );
}
