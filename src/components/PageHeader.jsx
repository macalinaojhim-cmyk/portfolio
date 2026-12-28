import { profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { UiIcons } from "./Icons.jsx";

export default function PageHeader({ kicker, title, lead, children }) {
  return (
    <header className="page-hero">
      <p className="hero-kicker anim-in" style={{ "--d": "0s" }}>
        <span className="kicker-dot" aria-hidden="true" />
        {kicker || profile.edition}
      </p>

      <h1 className="page-title anim-in" style={{ "--d": ".04s" }}>
        {title}
      </h1>

      <p className="hero-lead anim-in" style={{ "--d": ".08s" }}>
        {lead}
      </p>

      <div className="hero-actions anim-in" style={{ "--d": ".12s" }}>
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