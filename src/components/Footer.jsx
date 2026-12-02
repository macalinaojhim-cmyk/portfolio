import { profile } from "../data/portfolio.js";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="wordmark">
              <span className="wordmark-initials">{profile.initials}</span>
              <span className="wordmark-divider" aria-hidden="true">/</span>
              <span className="wordmark-name">{profile.name}</span>
            </a>
            <p className="footer-colophon">
              Personal portfolio &amp; case study archive. Set in Space Grotesk, Inter,
              and JetBrains Mono.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <span className="mono-label">Index</span>
            <ul className="footer-links">
              <li><a href="#home">00 / Home</a></li>
              <li><a href="#about">01 / About</a></li>
              <li><a href="#skills">02 / Skills</a></li>
              <li><a href="#projects">03 / Projects</a></li>
              <li><a href="#experience">04 / Experience</a></li>
              <li><a href="#contact">05 / Contact</a></li>
            </ul>
          </nav>

          <div className="footer-meta">
            <span className="mono-label">Location</span>
            <p>{profile.fullLocation}</p>
            <p className="footer-copy">© {year} {profile.name}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
