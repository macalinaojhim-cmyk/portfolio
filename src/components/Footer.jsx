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
            <span className="mono-label">Navigation</span>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#contact">Contact</a></li>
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
