import { profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { UiIcons } from "../components/Icons.jsx";
import Projects from "../components/Projects.jsx";

export default function ProjectsPage() {
  return (
    <>
      <header className="page-hero">
        <p className="hero-kicker anim-in" style={{ "--d": ".05s" }}>
          <span className="kicker-dot" aria-hidden="true" />
          {profile.name} — Project Gallery
        </p>
        <h1 className="page-title anim-in" style={{ "--d": ".1s" }}>
          Complete project gallery.
        </h1>
        <p className="hero-lead anim-in" style={{ "--d": ".16s" }}>
          Practical applications combining analytical models, operations research,
          and web development to solve real operational problems — with full
          breakdowns of the problem, approach, and my contributions.
        </p>
        <div className="hero-actions anim-in" style={{ "--d": ".22s" }}>
          <Link to="/" hash="#contact" className="btn btn-primary">
            <span>Contact Me</span>
            <UiIcons.ArrowRight />
          </Link>
          <Link to="/" className="btn btn-ghost">
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <div className="bento">
        <Projects variant="full" />
      </div>
    </>
  );
}
