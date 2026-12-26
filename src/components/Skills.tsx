import { skills } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

// The reference marquee translates -33.333%, so the list is rendered 3×.
const track = [...skills, ...skills, ...skills];

export function Skills() {
  return (
    <section id="skills" className="skill-section">
      <SectionTitle>Skills</SectionTitle>
      <div className="marquee-container">
        <div className="marquee">
          {track.map((skill, index) => (
            <span className="skill-pill" key={`${skill.name}-${index}`}>
              <span className="skill-icon" aria-hidden="true">
                {skill.icon}
              </span>
              <span className="skill-name">{skill.name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
