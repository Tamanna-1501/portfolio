import { profile } from "../data";
import { DownloadIcon } from "./Icons";

const floaters = ["React", "Node.js", "Next.js", "Java", "MongoDB", "MySQL"];

export default function Hero() {
  return (
    <section id="home" className="hero container">
      <div className="hero-text reveal">
        <span className="badge">
          <i className="dot" /> Open to opportunities
        </span>
        <h1>
          Hi, I'm <span className="grad">{profile.name}</span>
        </h1>
        <h2 className="headline">{profile.headline}</h2>
        <p className="lead">{profile.subtitle}</p>
        <div className="actions">
          <a className="btn primary" href={profile.resume} download>
            <DownloadIcon /> Resume
          </a>
          <a className="btn outline" href="#projects">
            View Projects
          </a>
          <a className="btn outline" href="#contact">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-visual reveal" aria-hidden="true">
        <div className="orb">
          <div className="orb-inner">
            <span>&lt;/&gt;</span>
          </div>
        </div>
        {floaters.map((f, i) => (
          <span key={f} className={`float f${i + 1}`}>
            {f}
          </span>
        ))}
      </div>
    </section>
  );
}
