import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";

const LINKS = [
  { href: "#home", index: "00", label: "Index" },
  { href: "#about", index: "01", label: "About" },
  { href: "#skills", index: "02", label: "Skills" },
  { href: "#projects", index: "03", label: "Projects" },
  { href: "#experience", index: "04", label: "Experience" },
  { href: "#contact", index: "05", label: "Contact" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
      <nav className="nav-inner container" aria-label="Main navigation">
        <a href="#home" className="wordmark" onClick={close}>
          <span className="wordmark-initials">{profile.initials}</span>
          <span className="wordmark-divider" aria-hidden="true">/</span>
          <span className="wordmark-name">{profile.name}</span>
        </a>

        <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                className={`nav-link${active === l.href ? " active" : ""}`}
                href={l.href}
                onClick={close}
              >
                <span className="nav-index">{l.index}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <svg
              className="icon-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg
              className="icon-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          </button>

          <button
            id="hamburger"
            className={`hamburger${open ? " open" : ""}`}
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
