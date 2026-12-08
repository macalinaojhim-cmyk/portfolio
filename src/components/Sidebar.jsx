import { useEffect, useState } from "react";
import { profile } from "../data/portfolio.js";
import { BrandIcon, NavIcons, UiIcons } from "./Icons.jsx";
import profilePhoto from "../assets/profile.jpg";

export const NAV_LINKS = [
  { href: "#home", label: "Home", icon: NavIcons.Home },
  { href: "#projects", label: "Projects", icon: NavIcons.Projects },
  { href: "#skills", label: "Skills", icon: NavIcons.Skills },
  { href: "#about", label: "About", icon: NavIcons.About },
  { href: "#education", label: "Education", icon: NavIcons.Education },
  { href: "#contact", label: "Contact", icon: NavIcons.Contact },
];

function SidebarContent({ active, onNavigate, theme, onToggleTheme }) {
  const year = new Date().getFullYear();

  return (
    <div className="sidebar-content">
      {/* Profile block */}
      <div className="sidebar-profile">
        <div className="sidebar-avatar">
          <img
            src={profilePhoto}
            alt={`${profile.name} — profile photo`}
            width="96"
            height="96"
          />
        </div>
        <h2 className="sidebar-name">{profile.name}</h2>
        <p className="sidebar-title">{profile.title}</p>
        <p className="sidebar-location">
          <UiIcons.Pin />
          <span>{profile.location}</span>
        </p>
      </div>

      {/* Social links */}
      <div className="sidebar-socials">
        {profile.socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label={s.label}
            title={s.label}
          >
            <BrandIcon name={s.name} />
          </a>
        ))}
        <button
          type="button"
          className="social-btn theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <NavIcons.Sun /> : <NavIcons.Moon />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav" aria-label="Main navigation">
        <ul>
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`nav-item${active === link.href ? " active" : ""}`}
                  onClick={onNavigate}
                  aria-current={active === link.href ? "page" : undefined}
                >
                  <span className="nav-item-icon">
                    <Icon />
                  </span>
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <p>
          © {year} {profile.name}.
          <br />
          All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default function Sidebar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  /* Scroll-spy for the active navigation item */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* Lock body scroll while the mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Close the drawer if the viewport grows to desktop */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="sidebar" aria-label="Profile and navigation">
        <SidebarContent
          active={active}
          onNavigate={close}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
      </aside>

      {/* Mobile top bar */}
      <header className="mobile-topbar">
        <a href="#home" className="mobile-brand" onClick={close}>
          <img src={profilePhoto} alt="" width="34" height="34" />
          <span>{profile.name}</span>
        </a>
        <button
          type="button"
          className={`hamburger${open ? " open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className={`drawer-overlay${open ? " open" : ""}`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        id="mobile-drawer"
        className={`mobile-drawer${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <SidebarContent
          active={active}
          onNavigate={close}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
      </div>
    </>
  );
}
