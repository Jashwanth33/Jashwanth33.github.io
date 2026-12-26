import { aboutItems } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

export function About() {
  return (
    <section id="about" className="container">
      <SectionTitle>About</SectionTitle>
      <div className="about-me-content">
        <ul className="about-bio">
          {aboutItems.map((item) => (
            <li key={item.highlight} className="about-bio-item">
              <span className="about-bio-marker" aria-hidden="true" />
              <span>
                <strong className="bio-highlight">{item.highlight}</strong>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
