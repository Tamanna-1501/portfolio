import { skillGroups } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <span className="eyebrow center reveal">Tools &amp; skills</span>
      <h2 className="title center reveal">
        My <span className="grad">Skills</span>
      </h2>
      <p className="sub center reveal">
        Tools and fundamentals I use to build and debug real applications.
      </p>

      <div className="skill-grid">
        {skillGroups.map((g) => (
          <div className="card reveal" key={g.title}>
            <h3>{g.title}</h3>
            <div className="tags">
              {g.items.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
