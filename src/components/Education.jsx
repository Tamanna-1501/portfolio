import { education, achievements } from "../data";

export default function Education() {
  return (
    <section id="education" className="section container">
      <span className="eyebrow center reveal">Academics</span>
      <h2 className="title center reveal">
        My <span className="grad">Education</span>
      </h2>
      <p className="sub center reveal">My academic qualifications.</p>

      <div className="edu-grid">
        {education.map((e) => (
          <div className="card reveal" key={e.title}>
            <h3>{e.title}</h3>
            <p className="org">{e.org}</p>
            <p className="meta">{e.meta}</p>
            {e.text && <p className="muted">{e.text}</p>}
          </div>
        ))}
      </div>

      <h3 className="sub-title center reveal">Achievements</h3>
      <div className="exp-grid">
        {achievements.map((a) => (
          <div className="card reveal" key={a.title}>
            <h3>{a.title}</h3>
            <p className="muted">{a.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
