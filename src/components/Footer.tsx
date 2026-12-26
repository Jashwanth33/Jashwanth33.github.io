import { footerQuote, profile } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-quote">“{footerQuote}”</p>
        <p className="footer-made">
          Designed & built by {profile.name} ✦ with a lot of ☕
        </p>
        <div className="footer-bottom">
          <span className="footer-copyright">
            © {new Date().getFullYear()} {profile.username}
          </span>
          <span className="footer-visitors">Chennai, India 🇮🇳</span>
        </div>
      </div>
    </footer>
  );
}
