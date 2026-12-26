import { projects, type Project } from "../data/portfolio";
import { SectionTitle } from "./SectionTitle";

function ProjectBanner({ project }: { project: Project }) {
  return (
    <div className="banner">
      {project.image ? (
        <img className="banner-img" src={project.image} alt="" aria-hidden="true" />
      ) : (
        <div className="project-banner-art" aria-hidden="true">
          <span className="project-banner-mono">
            {project.name
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")}
          </span>
          <span className="project-banner-grid" />
        </div>
      )}
      {project.badge && (
        <div className="stats-badge">
          <span className="stats-text">{project.badge}</span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectBanner project={project} />
      <div className="project-details">
        <div className="project-header-row">
          <h3 className="project-name">
            {project.name}
            {project.paper && (
              <span className="project-pill" title="Research paper">
                📄 Paper
              </span>
            )}
          </h3>
          <div className="project-link-icons">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
                title="GitHub repository"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.93c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                aria-label="Live demo"
                title="Live demo"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <path d="M15 3h6v6" />
                  <path d="M10 14 21 3" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className="exp-company-row">
          <span className="exp-role">{project.role}</span>
          <span className="hero-section-profile-dot">•</span>
          <span className="exp-meta-inline">{project.year}</span>
        </div>

        <p className="project-desc">{project.impact}</p>

        <div className="project-tech-label">Tech:</div>
        <div className="project-tech">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="project-section">
      <SectionTitle>Projects</SectionTitle>
      {projects.map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </section>
  );
}
