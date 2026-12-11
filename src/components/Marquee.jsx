import { marquee } from "../data";
import {
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPrisma,
  SiJsonwebtokens,
  SiPostman,
  SiGit,
  SiGithub,
  SiHtml5,
  SiBootstrap,
} from "react-icons/si";
import { FaJava, FaCss3Alt, FaUserShield } from "react-icons/fa";
import { TbApi } from "react-icons/tb";

const icons = {
  JavaScript: [SiJavascript, "#F7DF1E"],
  Java: [FaJava, "#ED8B00"],
  "React.js": [SiReact, "#61DAFB"],
  "Next.js": [SiNextdotjs, "currentColor"],
  "Node.js": [SiNodedotjs, "#5FA04E"],
  "Express.js": [SiExpress, "currentColor"],
  MongoDB: [SiMongodb, "#47A248"],
  MySQL: [SiMysql, "#4479A1"],
  Prisma: [SiPrisma, "currentColor"],
  "REST APIs": [TbApi, "#0EA5E9"],
  JWT: [SiJsonwebtokens, "#D63AFF"],
  RBAC: [FaUserShield, "#2563EB"],
  Postman: [SiPostman, "#FF6C37"],
  Git: [SiGit, "#F05032"],
  GitHub: [SiGithub, "currentColor"],
  HTML5: [SiHtml5, "#E34F26"],
  CSS3: [FaCss3Alt, "#1572B6"],
  Bootstrap: [SiBootstrap, "#7952B3"],
};

export default function Marquee() {
  const items = [...marquee, ...marquee];

  return (
    <section id="tech" className="section container">
      <span className="eyebrow center reveal">Tech stack</span>
      <h2 className="title center reveal">
        Technologies <span className="grad">I Use</span>
      </h2>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {items.map((name, i) => {
            const [Icon, color] = icons[name] || [null, null];
            return (
              <span className="chip" key={`${name}-${i}`}>
                {Icon ? (
                  <Icon className="chip-icon" style={{ color }} />
                ) : (
                  <i className="dot-sm" />
                )}
                <span>{name}</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
