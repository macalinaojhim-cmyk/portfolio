import { profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { UiIcons } from "./Icons.jsx";
import Counter from "./Counter.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grid">
        {/* Headline block */}
        <div className="hero-copy">
          <p className="hero-kicker anim-in" style={{ "--d": ".05s" }}>
            <span className="kicker-dot" aria-hidden="true" />
            {profile.edition}
          </p>
          <h1 className="hero-headline anim-in" style={{ "--d": ".1s" }}>
            {profile.heroHeadline}
          </h1>
          <p className="hero-lead anim-in" style={{ "--d": ".16s" }}>
            {profile.heroDesc} {profile.heroLead}
          </p>

          <div className="hero-actions anim-in" style={{ "--d": ".22s" }}>
            <Link to="/contact" className="btn btn-primary">
              <span>Contact Me</span>
              <UiIcons.ArrowRight />
            </Link>
            <Link to="/projects" className="btn btn-ghost">
              <span>View Projects</span>
            </Link>
          </div>

          <p className="availability anim-in" style={{ "--d": ".28s" }}>
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>
        </div>

        {/* At-a-glance stats card */}
        <aside className="hero-stats card anim-in" style={{ "--d": ".24s" }} aria-label="Portfolio at a glance">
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
                <Counter value={s.value} suffix={s.suffix} />
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
