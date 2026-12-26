import { avatar, links, profile } from "../data/portfolio";

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-section-banner-outer">
        <div className="hero-section-profile">
          <div className="hero-section-avatar-wrapper">
            <div className="hero-section-avatar">
              <img
                className="avatar-img"
                src={avatar}
                alt={`${profile.name} — ${profile.role}`}
              />
            </div>
          </div>

          <div className="hero-section-profile-info">
            <div className="hero-section-profile-main">
              <div className="hero-section-profile-name-row">
                <h1 className="hero-section-profile-name">
                  {profile.name}
                  <span className="heart" title="Thanks for stopping by!">
                    💚
                  </span>
                </h1>
              </div>

              <div className="hero-section-profile-username">
                <a href={links.github} target="_blank" rel="noreferrer">
                  @{profile.username}
                </a>
                <span className="hero-section-profile-dot">•</span>
                <span>{profile.role}</span>
              </div>

              <div className="hero-section-profile-status-row">
                <span className="status-dot" aria-hidden="true" />
                <span className="status-text">{profile.status}</span>
                <span className="hero-section-profile-dot">•</span>
                <span className="status-subtext">{profile.tagline}</span>
              </div>

              <div className="hero-section-profile-meta-row">
                <span className="hero-section-profile-meta">📍 {profile.location}</span>
                <span className="hero-section-profile-dot">•</span>
                <a className="hero-section-profile-meta" href={links.phone}>
                  📞 {profile.phone}
                </a>
                <span className="hero-section-profile-dot">•</span>
                <a className="hero-section-profile-meta" href={links.email}>
                  ✉️ Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero-divider" />
        <div className="contact-me">
          <a className="contact-btn" href={links.email}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            Email
          </a>
          <a className="contact-btn" href={links.github} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.51 2.87 8.34 6.84 9.69.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.19-1.11-1.51-1.11-1.51-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.93c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
            </svg>
            GitHub
          </a>
          <a className="contact-btn" href={links.linkedin} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.3-.02-2.96-1.8-2.96-1.8 0-2.08 1.4-2.08 2.86V21h-4V9Z" />
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
