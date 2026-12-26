const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-links">
          {links.map((link) => (
            <a key={link.href} className="navbar-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a
          className="navbar-star"
          href="https://github.com/Jashwanth33"
          target="_blank"
          rel="noreferrer"
        >
          <span className="navbar-star-icon">★</span>
          <span>GitHub</span>
        </a>
      </div>
    </nav>
  );
}
