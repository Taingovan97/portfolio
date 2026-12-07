import { skillGroups } from "../content/portfolio";
import { Reveal } from "./reveal";

export function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><span className="section-number">04 / TOOLKIT</span><h2>What I work with<span className="title-dot">.</span></h2></div><p>Tools and technologies I use to turn architecture into working software.</p></div></Reveal>
        <div className="skills-grid">{skillGroups.map((group, index) => <Reveal key={group.title} delay={index * 0.08}><div className="skill-group"><span className="skill-group-number">0{index + 1} /</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div></Reveal>)}</div>
      </div>
    </section>
  );
}
