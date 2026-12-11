import { useState } from "react";
import { projects } from "../data";
import { GithubIcon, ArrowIcon } from "./Icons";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="section container">
      <span className="eyebrow center reveal">Featured projects</span>
      <h2 className="title center reveal">
        Featured <span className="grad">Projects</span>
      </h2>
     <p className="sub center reveal">
  A college group project, an individual project, two internship projects and more.
</p>

      <div className="project-grid">
        {projects.map((p) => (
          <article className="card project reveal" key={p.id}>
            <span className="pill">{p.badge}</span>
            <h3>{p.title}</h3>
            <p className="muted">{p.short}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="actions">
              <button
                className="btn primary sm"
                onClick={() => setActive(p)}
              >
                View Details <ArrowIcon />
              </button>
              {p.github && (
                <a
                  className="btn outline sm"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GithubIcon /> GitHub
                </a>
              )}
              {p.live && (
                <a
                  className="btn outline sm"
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowIcon /> Live Site
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {active && (
        <ProjectModal project={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
