import { Reveal } from "./reveal";

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container section-grid">
        <Reveal><div className="section-side"><span className="section-number">01 / ABOUT</span><span className="side-rule" /></div></Reveal>
        <div className="section-main">
          <Reveal><p className="section-kicker">A LITTLE ABOUT ME</p><h2>Thoughtful engineering<br />for <em>complex systems.</em></h2></Reveal>
          <div className="about-columns">
            <Reveal delay={0.08}><p className="lead-text">I build the services behind experiences that need to feel immediate, dependable, and easy to use.</p></Reveal>
            <Reveal delay={0.16}><div className="body-copy"><p>My recent work centers on Go microservices for traffic operations, asynchronous communication, and live event delivery. I enjoy turning complicated data flows into clear, testable systems.</p><p>Before focusing on backend development, I worked on C++ and XR/VR simulations. That foundation shaped how I think about performance, reliability, and the details users never need to notice.</p></div></Reveal>
          </div>
          <Reveal><div className="about-note"><span className="note-symbol">↗</span><span>Currently building at <strong>Rikkeisoft</strong><br />Previously at Viettel High Tech</span></div></Reveal>
        </div>
      </div>
    </section>
  );
}
