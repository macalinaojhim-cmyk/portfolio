import { profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { UiIcons } from "./Icons.jsx";
import Counter from "./Counter.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker anim-in" style={{ "--d": "0s" }}>
            <span className="kicker-dot" aria-hidden="true" />
            {profile.edition}
          </p>

          <h1 className="hero-headline anim-in" style={{ "--d": ".04s" }}>
            {profile.heroHeadline}
          </h1>

          <p className="hero-lead anim-in" style={{ "--d": ".08s" }}>
            {profile.heroDesc} {profile.heroLead}
          </p>

          <div className="hero-actions anim-in" style={{ "--d": ".12s" }}>
            <Link to="/contact" className="btn btn-primary">
              <span>Contact Me</span>
              <UiIcons.ArrowRight />
            </Link>

            <Link to="/projects" className="btn btn-ghost">
              <span>View Projects</span>
            </Link>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="btn btn-ghost"
                aria-label={`Download CV of ${profile.name} (PDF)`}
              >
                <UiIcons.Download />
                <span>Download CV</span>
              </a>
            )}
          </div>

          <p className="availability anim-in" style={{ "--d": ".16s" }}>
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
        </div>

        <aside
          className="hero-stats card anim-in"
          style={{ "--d": ".14s" }}
          aria-label="Portfolio at a glance"
        >
          <header className="card-head">
            <span className="card-icon" aria-hidden="true">
              <UiIcons.Code />
            </span>

            <div className="card-head-text">
              <h2 className="card-title">At a Glance</h2>
              <p className="card-desc">A quick snapshot of my work so far.</p>
            </div>
          </header>

          <div className="stats-grid">
            {profile.stats.map((s) => (
              <div className="stat-cell" key={s.label}>
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  animate={s.animate !== false}
                />
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}