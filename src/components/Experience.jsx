import { useState } from "react";
import { experience } from "../data";
import { GithubIcon, ArrowIcon } from "./Icons";
import ProjectModal from "./ProjectModal";

export default function Experience() {
  const [active, setActive] = useState(null);

  return (
    <section id="experience" className="section container">
      <span className="eyebrow center reveal">My journey</span>
      <h2 className="title center reveal">
        My <span className="grad">Experience</span>
      </h2>
      <p className="sub center reveal">
        My internship and professional training.
      </p>

      <div className="project-grid">
        {experience.map((e) => (
          <article className="card project reveal" key={e.id}>
            <span className="pill">{e.badge}</span>
            <h3>{e.title}</h3>
            <p className="org">{e.org}</p>
            <p className="muted">{e.short}</p>
            <div className="tags">
              {e.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
            <div className="actions">
              <button
                className="btn primary sm"
                onClick={() => setActive(e)}
              >
                View Details <ArrowIcon />
              </button>
              {e.links &&
                e.links.map((l) => (
                  <a
                    key={l.url}
                    className="btn outline sm"
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {l.url.includes("github.com") ? (
                      <GithubIcon />
                    ) : (
                      <ArrowIcon />
                    )}{" "}
                    {l.label}
                  </a>
                ))}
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
