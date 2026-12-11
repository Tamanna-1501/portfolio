import { workProcess } from "../data";
import { FiSearch, FiLayout, FiCode, FiCheckCircle, FiSend } from "react-icons/fi";

const stepIcons = [FiSearch, FiLayout, FiCode, FiCheckCircle, FiSend];

export default function Process() {
  return (
    <section id="process" className="section container">
      <span className="eyebrow center reveal">My process</span>
      <h2 className="title center reveal">
        How I <span className="grad">Work</span>
      </h2>
      <p className="sub center reveal">
        The steps I follow to turn a requirement into working software.
      </p>

      <div className="process-grid">
        {workProcess.map((s, i) => {
          const Icon = stepIcons[i];
          return (
            <div
              className="card process-step reveal"
              key={s.step}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="process-top">
                <span className="process-icon">
                  <Icon />
                </span>
                <span className="process-num">{s.step}</span>
              </div>
              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
