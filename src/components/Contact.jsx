import { profile } from "../data";
import {
  MailIcon,
  GithubIcon,
  LinkedinIcon,
  DownloadIcon,
} from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="section container">
      <div className="card contact-card reveal">
        <span className="eyebrow center">Let's connect</span>
        <h2 className="title">
          Let's build <span className="grad">something useful.</span>
        </h2>
        <p className="muted">
          I'm open to Software Engineer and Full-Stack Developer roles. Reach
          out and let's talk.
        </p>
        <div className="actions center-actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>
            <MailIcon /> Email Me
          </a>
          <a
            className="btn outline"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon /> LinkedIn
          </a>
          <a
            className="btn outline"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon /> GitHub
          </a>
          <a className="btn outline" href={profile.resume} download>
            <DownloadIcon /> Resume
          </a>
        </div>
      </div>
    </section>
  );
}
