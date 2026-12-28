import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio.js";
import { Link, useRouter } from "../lib/router.jsx";
import { BrandIcon, NavIcons, UiIcons } from "./Icons.jsx";
import profilePhoto from "../assets/profile.jpg";

export const NAV_LINKS = [
  { id: "home", to: "/", hash: "", label: "Home", icon: NavIcons.Home },
  { id: "projects", to: "/projects", hash: "", label: "Projects", icon: NavIcons.Projects },
  { id: "skills", to: "/skills", hash: "", label: "Skills", icon: NavIcons.Skills },
  { id: "about", to: "/about", hash: "", label: "About", icon: NavIcons.About },
  { id: "education", to: "/education", hash: "", label: "Education", icon: NavIcons.Education },
  { id: "contact", to: "/contact", hash: "", label: "Contact", icon: NavIcons.Contact },
];

/* Route → active nav item (pages outside the Home scroll-spy). */
const ROUTE_NAV = {
  "/projects": "projects",
  "/skills": "skills",
  "/about": "about",
  "/education": "education",
  "/contact": "contact",
};

/* Home-page sections tracked by the scroll-spy (nav id → section element id). */
const SPY_SECTIONS = ["home", "projects", "skills", "about", "education", "contact"];

function SidebarContent({ activeId, onNavigate, theme, onToggleTheme }) {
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
              <li key={link.id}>
                <Link
                  to={link.to}
                  hash={link.hash}
                  className={`nav-item${activeId === link.id ? " active" : ""}`}
                  onClick={onNavigate}
                  aria-current={activeId === link.id ? "page" : undefined}
                >
                  <span className="nav-item-icon">
                    <Icon />
                  </span>
                  <span>{link.label}</span>
                </Link>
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
  const { route, tick } = useRouter();
  const [open, setOpen] = useState(false);
  const [spyId, setSpyId] = useState("home");
  const burgerRef = useRef(null);
  const drawerRef = useRef(null);

  /* Closing the drawer returns keyboard focus to the hamburger button. */
  const close = () => {
    setOpen(false);
    burgerRef.current?.focus();
  };

  const toggleDrawer = () => {
    if (open) close();
    else setOpen(true);
  };

  /* Move focus into the drawer when it opens (it is a modal dialog). */
  useEffect(() => {
    if (open) drawerRef.current?.focus();
  }, [open]);

  /* Active item: route-based on the dedicated pages, scroll-spy on the Home page. */
  const activeId = route === "/" ? spyId : ROUTE_NAV[route] || "home";

  useEffect(() => {
    if (route !== "/") return;
    const sections = SPY_SECTIONS.map((id) => [id, document.getElementById(id)]).filter(
      ([, el]) => el
    );
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSpyId(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach(([, el]) => io.observe(el));

    /* The last section sits at the page bottom and may never reach the
       observer band — when scrolled all the way down, mark it active. */
    const lastId = SPY_SECTIONS[SPY_SECTIONS.length - 1];
    const onScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) setSpyId(lastId);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [route, tick]);

  /* Lock body scroll while the mobile drawer is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /*
   * While the drawer is open: Escape closes it (returning focus to the
   * hamburger), and Tab is trapped inside the dialog so keyboard focus
   * cannot escape to the page behind it.
   */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusable = [
        ...drawerRef.current.querySelectorAll('a[href], button:not([disabled])'),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === drawerRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // `close` only uses refs/setState, so re-subscribing on `open` is enough.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* Close the drawer if the viewport grows to desktop */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="sidebar" aria-label="Profile and navigation">
        <SidebarContent
          activeId={activeId}
          onNavigate={close}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
      </aside>

      {/* Mobile top bar */}
      <header className="mobile-topbar">
        <Link to="/" className="mobile-brand" onClick={close}>
          <img src={profilePhoto} alt="" width="34" height="34" />
          <span>{profile.name}</span>
        </Link>
        <button
          type="button"
          ref={burgerRef}
          className={`hamburger${open ? " open" : ""}`}
          onClick={toggleDrawer}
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
        aria-hidden={!open}
        tabIndex={-1}
        // React 18 does not render the boolean `inert` prop, so toggle the
        // attribute imperatively: a closed drawer must not be focusable.
        // (CSS `visibility: hidden` provides the same guarantee visually.)
        ref={(el) => {
          drawerRef.current = el;
          if (!el) return;
          if (open) el.removeAttribute("inert");
          else el.setAttribute("inert", "");
        }}
      >
        <SidebarContent
          activeId={activeId}
          onNavigate={close}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
      </div>
    </>
  );
}
