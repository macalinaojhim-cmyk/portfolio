import { profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { UiIcons } from "./Icons.jsx";

/**
 * Shared page header for the dedicated pages (/projects, /skills, ...).
 * Pass `children` to override the default action buttons.
 */
export default function PageHeader({ kicker, title, lead, children }) {
  return (
    <header className="page-hero">
      <p className="hero-kicker anim-in" style={{ "--d": ".05s" }}>
        <span className="kicker-dot" aria-hidden="true" />
        {kicker || profile.edition}
      </p>
      <h1 className="page-title anim-in" style={{ "--d": ".1s" }}>
        {title}
      </h1>
      <p className="hero-lead anim-in" style={{ "--d": ".16s" }}>
        {lead}
      </p>
      <div className="hero-actions anim-in" style={{ "--d": ".22s" }}>
        {children || (
          <>
            <Link to="/contact" className="btn btn-primary">
              <span>Contact Me</span>
              <UiIcons.ArrowRight />
            </Link>
            <Link to="/" className="btn btn-ghost">
              <span>Back to Home</span>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
