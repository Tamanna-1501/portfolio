import { about, stats } from "../data";

export default function About() {
  return (
    <section id="about" className="section container">
      <div className="about-grid">
        <div className="about-visual reveal">
          <div className="about-pill">
            <img
              className="about-photo"
              src="/photo.jpg"
              alt="Portrait of Tamanna"
              width="290"
              height="390"
            />
          </div>
        </div>

        <div className="reveal">
          <span className="eyebrow">About me</span>
          <h2 className="title">
            About <span className="grad">Me</span>
          </h2>
          {about.map((p) => (
            <p key={p} className="muted para">
              {p}
            </p>
          ))}

          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <a className="btn outline" href="#contact">
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
}
