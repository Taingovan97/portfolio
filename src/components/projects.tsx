import { projects } from "../content/portfolio";
import { Reveal } from "./reveal";

export function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Reveal><div className="section-heading"><div><span className="section-number">02 / SELECTED WORK</span><h2>Projects<span className="title-dot">.</span></h2></div><p>A selection of systems I&apos;ve helped build, improve, and keep running.</p></div></Reveal>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index % 2 ? 0.1 : 0}>
              <article className="project-card">
                <div className="project-top"><span>{project.number} / {project.category}</span><span>{project.period}</span></div>
                <div className="project-symbol" aria-hidden="true"><span className="symbol-ring" /><span className="symbol-center">{project.number}</span></div>
                <div className="project-body"><h3>{project.name}</h3><p className="project-description">{project.description}</p><ul className="project-contributions">{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
