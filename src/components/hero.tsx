import { ArrowDown, ArrowUpRight, Download } from "./icons";
import { Reveal } from "./reveal";
import { profile } from "../content/portfolio";

function SystemVisual() {
  return (
    <div className="system-visual" aria-label="Abstract diagram of events flowing through backend services" role="img">
      <div className="visual-grid" />
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="visual-topline"><span className="signal-dot" /> SYSTEMS IN MOTION <span>001</span></div>
      <div className="node node-input"><span className="node-index">01 / INPUT</span><strong>Events</strong><small>real-time signals</small></div>
      <div className="node node-core"><span className="node-index">02 / PROCESS</span><strong>Go services</strong><small>reliable by design</small><span className="core-pulse" /></div>
      <div className="node node-output"><span className="node-index">03 / DELIVER</span><strong>Live updates</strong><small>when they matter</small></div>
      <div className="visual-path path-one" /><div className="visual-path path-two" />
      <div className="visual-bottomline"><span>ENGINEERING FOR FLOW</span><span>HANOI · VN</span></div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-glow" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal><p className="eyebrow"><span className="eyebrow-line" /> HELLO, I&apos;M TAI NGO <span className="eyebrow-star">✳</span></p></Reveal>
          <Reveal delay={0.08}><h1>Building backend<br /> <span>systems that move</span><br /> with the world<span className="title-dot">.</span></h1></Reveal>
          <Reveal delay={0.16}><p className="hero-description">I&apos;m a <strong>Go Backend Engineer</strong> in Hanoi, working across real-time systems, event-driven services, and the data that powers them.</p></Reveal>
          <Reveal delay={0.24}><div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight /></a><a className="button button-secondary" href={profile.cv} download>Download CV <Download /></a></div></Reveal>
          <Reveal delay={0.3}><div className="hero-meta"><span><span className="status-pulse" /> BASED IN HANOI, VIETNAM</span><span>SCROLL TO EXPLORE <ArrowDown /></span></div></Reveal>
        </div>
        <Reveal className="hero-visual-wrap" delay={0.18}><SystemVisual /></Reveal>
      </div>
      <div className="container hero-bottom"><span>01 / INTRODUCTION</span><span>BACKEND ENGINEERING · REAL-TIME SYSTEMS · DATA</span></div>
    </section>
  );
}
