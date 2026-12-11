import { useEffect } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, GithubIcon, ArrowIcon } from "./Icons";

export default function ProjectModal({ project, onClose }) {
  const d = project.details;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="icon-btn modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          <CloseIcon />
        </button>

        <span className="pill">{project.badge}</span>
        <h3>{project.title}</h3>
        <p className="muted">{project.subtitle}</p>

        <h4>Overview</h4>
        <p>{d.overview}</p>

        {d.role && (
          <>
            <h4>My role</h4>
            <p>{d.role}</p>
          </>
        )}

        <h4>Highlights</h4>
        <ol className="highlights">
          {d.highlights.map((h) => (
            <li key={h.title}>
              <strong>{h.title}</strong>
              <p>{h.text}</p>
              {h.points && (
                <ul>
                  {h.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        {d.challenge && (
          <>
            <h4>Challenge and solution</h4>
            <div className="callout">
              <p>
                <strong>Challenge:</strong> {d.challenge}
              </p>
              <p>
                <strong>Solution:</strong> {d.solution}
              </p>
              <p>
                <strong>Result:</strong> {d.result}
              </p>
            </div>
          </>
        )}

        {d.flow && (
          <>
            <h4>{d.flowTitle || "Request flow"}</h4>
            <div className="flow">
              {d.flow.map((step) => (
                <span className="step" key={step}>
                  {step}
                </span>
              ))}
            </div>
          </>
        )}

        {d.stack && (
  <>
    <h4>Tech stack</h4>
    <p>{d.stack}</p>
  </>
)}

        {(project.github || project.live) && (
          <div className="actions">
            {project.github && (
              <a
                className="btn primary sm"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon /> View on GitHub
              </a>
            )}
            {project.live && (
              <a
                className="btn outline sm"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                <ArrowIcon /> Live Site
              </a>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}