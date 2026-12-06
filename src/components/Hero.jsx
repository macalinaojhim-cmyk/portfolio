import { profile, projects } from "../data/portfolio.js";
import { UiIcons } from "./Icons.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        {/* Main Asymmetric Editorial Grid */}
        <div className="hero-editorial-grid">
          <div className="hero-main">
            <p className="hero-kicker anim-in" style={{ "--d": ".08s" }}>
              {profile.name} — Personal Dossier
            </p>
            <h1 className="hero-headline anim-in" style={{ "--d": ".14s" }}>
              I turn problems into <span className="accent-italic">practical solutions.</span>
            </h1>
            <p className="hero-lead anim-in" style={{ "--d": ".2s" }}>
              {profile.heroDesc}
            </p>

            <div className="hero-links anim-in" style={{ "--d": ".26s" }}>
              <a href="#projects" className="editorial-link-primary">
                <span>Read Case Studies</span>
                <UiIcons.ArrowRight />
              </a>
              <a href="#contact" className="editorial-link-secondary">
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* Selected Projects Preview (Swiss Index Column) */}
          <aside
            className="hero-selected-preview anim-in"
            style={{ "--d": ".3s" }}
            aria-label="Selected projects preview"
          >
            <div className="preview-header">
              <span className="mono-label">Selected Works</span>
            </div>

            <ol className="preview-list">
              {projects.map((p) => (
                <li key={p.id} className="preview-item">
                  <a href={`#${p.id}`} className="preview-link">
                    <div className="preview-top">
                      <span className="preview-tag">{p.tag}</span>
                    </div>
                    <h2 className="preview-title">{p.title}</h2>
                    <p className="preview-summary">{p.subtitle}</p>
                    <div className="preview-stack">
                      {p.tags.slice(0, 4).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </a>
                </li>
              ))}
            </ol>

            <a href="#projects" className="preview-all-link">
              <span>View full case studies</span>
              <UiIcons.ArrowRight />
            </a>
          </aside>
        </div>

        {/* Bottom Footer Rule & Subtle Scroll Indicator */}
        <div className="hero-bottom-bar anim-in" style={{ "--d": ".36s" }}>
          <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
            <span className="mono-label">Scroll to read</span>
            <UiIcons.ChevronDown />
          </a>
        </div>
      </div>
    </section>
  );
}
