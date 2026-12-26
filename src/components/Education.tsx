import { education } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

const statusLabel: Record<string, string> = {
  current: "In progress",
  past: "Completed",
  future: "Upcoming",
};

export function Education() {
  return (
    <section id="education" className="experience-section">
      <SectionTitle>Education</SectionTitle>
      <div className="exp-timeline-container">
        <span className="exp-timeline-line" aria-hidden="true" />
        {education.map((entry) => (
          <div className="exp-timeline-item" key={entry.institution}>
            <span className={`exp-timeline-dot ${entry.status}`} aria-hidden="true" />
            <div className="exp-card">
              <div className="exp-header">
                <div className="exp-header-left">
                  <div className="exp-logo" aria-hidden="true">
                    🎓
                  </div>
                  <div className="exp-company-info">
                    <div className="exp-company-row">
                      <span className="exp-company-name">{entry.institution}</span>
                    </div>
                    <span className="exp-role-text">{entry.degree}</span>
                  </div>
                </div>
                <div className="exp-header-right">
                  <span className={`exp-status-badge ${entry.status}`}>
                    <span className={`exp-status-dot ${entry.status}`} aria-hidden="true">
                      ●
                    </span>
                    {statusLabel[entry.status]}
                  </span>
                  <div className="exp-meta">
                    <span>{entry.period}</span>
                    <span>{entry.detail}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
