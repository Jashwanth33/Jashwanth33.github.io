import { links, profile } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

export function Contact() {
  return (
    <section id="contact" className="contact-me-section">
      <SectionTitle>Contact</SectionTitle>
      <div className="contact-me-card">
        <h2 className="contact-me-title">Let's build something together</h2>
        <p className="contact-me-description">
          Open to AI Engineer roles, Generative AI projects, and collaborations —
          drop a message and I'll get back to you.
        </p>
        <div className="contact-links">
          <a className="contact-link-btn" href={links.email}>
            <span className="contact-link-icon">✉️</span> {profile.email}
          </a>
          <a className="contact-link-btn" href={links.phone}>
            <span className="contact-link-icon">📞</span> {profile.phone}
          </a>
          <a className="contact-link-btn" href={links.github} target="_blank" rel="noreferrer">
            <span className="contact-link-icon">🐙</span> GitHub
          </a>
          <a className="contact-link-btn" href={links.linkedin} target="_blank" rel="noreferrer">
            <span className="contact-link-icon">💼</span> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
