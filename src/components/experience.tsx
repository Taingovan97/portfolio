import { experience } from "../content/portfolio";
import { Reveal } from "./reveal";

export function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="container section-grid">
        <Reveal><div className="section-side"><span className="section-number">03 / EXPERIENCE</span><span className="side-rule" /></div></Reveal>
        <div className="section-main">
          <Reveal><p className="section-kicker">WHERE I&apos;VE WORKED</p><h2>The journey<br /><em>so far.</em></h2></Reveal>
          <div className="timeline">
            {experience.map((job, index) => <Reveal key={job.company} delay={index * 0.08}><article className="timeline-item"><span className="timeline-marker" /><div className="timeline-date">{job.period}</div><div className="timeline-content"><div className="timeline-title"><div><h3>{job.company}</h3><p>{job.title} <span>· {job.location}</span></p></div><span className="timeline-index">0{index + 1}</span></div><p className="timeline-description">{job.description}</p><div className="timeline-tags">{job.highlights.map((item) => <span key={item}>{item}</span>)}</div></div></article></Reveal>)}
          </div>
          <Reveal><div className="education"><span>EDUCATION</span><div><strong>Hanoi University of Science and Technology</strong><p>Bachelor of Information Technology · Very Good · 2020</p></div></div></Reveal>
        </div>
      </div>
    </section>
  );
}
