import { useState } from "react";
import { profile } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import profilePhoto from "../assets/profile.jpg";

export default function About() {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = profile.photo && !imgFailed;

  return (
    <section id="about" className="section">
      <div className="container">
        {/* Swiss Section Header */}
        <div className="section-header-grid reveal">
          <div className="section-index-col">
            <span className="section-index">01 / About</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-heading">
              Analytical foundations applied to practical software.
            </h2>
          </div>
        </div>

        {/* Asymmetric Editorial Spread */}
        <div className="about-editorial-grid">
          {/* Left Column: Portrait Plate + Specification Table */}
          <Reveal variant="reveal-left" className="about-dossier">
            <figure className="portrait-figure">
              <div className="portrait-frame">
                {showPhoto ? (
                  <img
                    src={profilePhoto}
                    alt={profile.name}
                    onError={() => setImgFailed(true)}
                  />
                ) : (
                  <div className="portrait-fallback">{profile.initials}</div>
                )}
              </div>
              <figcaption className="portrait-caption">
                <span>FIG. 01 — {profile.name.toUpperCase()}</span>
                <span>BS APPLIED MATHEMATICS</span>
              </figcaption>
            </figure>

            <dl className="spec-ledger">
              {profile.specs.map((spec) => (
                <div className="spec-row" key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right Column: Editorial Copy + Core Pillars */}
          <div className="about-narrative">
            <Reveal variant="reveal-right">
              <p className="editorial-pullquote">{profile.aboutLead}</p>

              <div className="editorial-prose">
                {profile.about.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="pillars-section">
              <div className="pillars-header">
                <span className="mono-label">Core Focus &amp; Approach</span>
              </div>
              <div className="pillars-grid">
                {profile.pillars.map((pillar, i) => (
                  <Reveal
                    as="article"
                    className="pillar-cell"
                    key={pillar.index}
                    delay={i * 0.06}
                  >
                    <span className="pillar-num">{pillar.index}</span>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-detail">{pillar.detail}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
