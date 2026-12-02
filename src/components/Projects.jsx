import { projects } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";
import { UiIcons } from "./Icons.jsx";

function CaseStudyVisual({ type, title }) {
  if (type === "inventory") {
    return (
      <svg
        viewBox="0 0 640 340"
        className="case-diagram-svg"
        role="img"
        aria-label={`${title} — EOQ and Reorder Point model diagram`}
      >
        {/* Background paper */}
        <rect width="640" height="340" fill="#FAF8F4" />

        {/* Subtle Swiss coordinate grid */}
        <g stroke="#E5E1D8" strokeWidth="1">
          <line x1="60" y1="40" x2="60" y2="270" />
          <line x1="60" y1="270" x2="600" y2="270" />
          <line x1="60" y1="95" x2="600" y2="95" strokeDasharray="3 3" />
          <line x1="60" y1="185" x2="600" y2="185" strokeDasharray="4 4" stroke="#B65C3A" />
          <line x1="220" y1="40" x2="220" y2="270" strokeDasharray="3 3" />
          <line x1="380" y1="40" x2="380" y2="270" strokeDasharray="3 3" />
          <line x1="540" y1="40" x2="540" y2="270" strokeDasharray="3 3" />
        </g>

        {/* Top header bar */}
        <text x="60" y="26" fill="#77766F" fontSize="10" fontFamily="JetBrains Mono, monospace">
          FIG 01.A — EOQ / ROP INVENTORY REPLENISHMENT MODEL
        </text>
        <text x="600" y="26" fill="#B65C3A" fontSize="10" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          Q* = √(2DS / H)
        </text>

        {/* Sawtooth Inventory Depletion Curve */}
        <polyline
          fill="none"
          stroke="#202020"
          strokeWidth="2.2"
          points="60,75 220,245 220,75 380,245 380,75 540,245 540,75 595,135"
        />

        {/* Reorder Point (ROP) threshold markers */}
        <circle cx="164" cy="185" r="4.5" fill="#B65C3A" />
        <circle cx="324" cy="185" r="4.5" fill="#B65C3A" />
        <circle cx="484" cy="185" r="4.5" fill="#B65C3A" />

        {/* ROP Label */}
        <rect x="470" y="160" width="124" height="19" fill="#F5F3EE" stroke="#B65C3A" strokeWidth="1" />
        <text x="532" y="173" fill="#B65C3A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          ROP = d × L + SS
        </text>

        {/* Lead Time Bracket */}
        <line x1="164" y1="256" x2="220" y2="256" stroke="#B65C3A" strokeWidth="1.5" />
        <text x="192" y="266" fill="#B65C3A" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          LEAD TIME (L)
        </text>

        {/* Axis labels */}
        <text x="50" y="80" fill="#77766F" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          Q*
        </text>
        <text x="50" y="188" fill="#B65C3A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          ROP
        </text>
        <text x="50" y="248" fill="#77766F" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          SS
        </text>

        {/* Bottom mini status ledger */}
        <rect x="60" y="288" width="540" height="34" fill="#F5F3EE" stroke="#DDD9D0" strokeWidth="1" />
        <text x="74" y="309" fill="#202020" fontSize="10" fontFamily="JetBrains Mono, monospace">
          MODULES: CRUD STOCK LEDGER  ·  EOQ CALCULATOR  ·  ROP RESTOCK ALERTS  ·  MYSQL STORAGE
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 340"
      className="case-diagram-svg"
      role="img"
      aria-label={`${title} — Two-stage print-laminate sequencing diagram`}
    >
      <rect width="640" height="340" fill="#FAF8F4" />

      {/* Top header */}
      <text x="48" y="28" fill="#77766F" fontSize="10" fontFamily="JetBrains Mono, monospace">
        FIG 02.A — TWO-STAGE FLOW SHOP SEQUENCE OPTIMIZATION
      </text>
      <text x="592" y="28" fill="#B65C3A" fontSize="10" fontFamily="JetBrains Mono, monospace" textAnchor="end">
        MINIMIZE MAKESPAN (C_max)
      </text>

      {/* Divider line */}
      <line x1="48" y1="40" x2="592" y2="40" stroke="#DDD9D0" strokeWidth="1" />

      {/* Section 1: Unoptimized Sequence */}
      <text x="48" y="64" fill="#77766F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        01 / UNOPTIMIZED ORDER (IDLE BOTTLENECKS)
      </text>

      <text x="48" y="92" fill="#202020" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PRINT
      </text>
      <rect x="115" y="78" width="110" height="20" fill="#202020" />
      <text x="170" y="92" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB A (LONG)
      </text>
      <rect x="229" y="78" width="60" height="20" fill="#77766F" />
      <text x="259" y="92" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB B
      </text>
      <rect x="293" y="78" width="95" height="20" fill="#202020" />
      <text x="340" y="92" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB C
      </text>

      <text x="48" y="122" fill="#202020" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LAMINATE
      </text>
      {/* Idle wait block */}
      <rect x="115" y="108" width="110" height="20" fill="none" stroke="#B65C3A" strokeDasharray="3 3" />
      <text x="170" y="122" fill="#B65C3A" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        IDLE WAIT
      </text>
      <rect x="229" y="108" width="85" height="20" fill="#202020" />
      <rect x="318" y="108" width="66" height="20" fill="none" stroke="#B65C3A" strokeDasharray="3 3" />
      <text x="351" y="122" fill="#B65C3A" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        IDLE
      </text>
      <rect x="388" y="108" width="145" height="20" fill="#77766F" />
      <text x="545" y="122" fill="#B65C3A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        T = 533m
      </text>

      {/* Mid rule */}
      <line x1="48" y1="152" x2="592" y2="152" stroke="#E5E1D8" strokeWidth="1" />

      {/* Section 2: Optimized Sequence */}
      <text x="48" y="176" fill="#B65C3A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        02 / OPTIMIZED SEQUENCE (REDUCED IDLE TIME &amp; EARLIER COMPLETION)
      </text>

      <text x="48" y="206" fill="#202020" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PRINT
      </text>
      <rect x="115" y="192" width="58" height="20" fill="#B65C3A" />
      <text x="144" y="206" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB B
      </text>
      <rect x="177" y="192" width="95" height="20" fill="#202020" />
      <text x="224" y="206" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB C
      </text>
      <rect x="276" y="192" width="110" height="20" fill="#77766F" />
      <text x="331" y="206" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB A
      </text>

      <text x="48" y="236" fill="#202020" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LAMINATE
      </text>
      <rect x="115" y="222" width="58" height="20" fill="none" stroke="#DDD9D0" strokeDasharray="3 3" />
      <rect x="177" y="222" width="90" height="20" fill="#B65C3A" />
      <text x="222" y="236" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB B
      </text>
      <rect x="271" y="222" width="100" height="20" fill="#202020" />
      <text x="321" y="236" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB C
      </text>
      <rect x="375" y="222" width="82" height="20" fill="#77766F" />
      <text x="416" y="236" fill="#F5F3EE" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB A
      </text>
      <text x="470" y="236" fill="#202020" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        T = 457m (-14.2%)
      </text>

      {/* Bottom pipeline bar */}
      <rect x="48" y="282" width="544" height="34" fill="#F5F3EE" stroke="#DDD9D0" strokeWidth="1" />
      <text x="64" y="303" fill="#202020" fontSize="10" fontFamily="JetBrains Mono, monospace">
        PIPELINE: JOB INPUT (PANDAS)  →  SEQUENCE SOLVER (NUMPY)  →  STREAMLIT DASHBOARD
      </text>
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Swiss Section Header */}
        <div className="section-header-grid reveal">
          <div className="section-index-col">
            <span className="section-index">03 / Selected Projects</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-heading">
              Editorial case studies in mathematical software.
            </h2>
            <p className="section-subcopy">
              Practical applications combining analytical models, operations research,
              and web development to solve real operational problems.
            </p>
          </div>
        </div>

        {/* Case Study List */}
        <div className="case-studies-list">
          {projects.map((project) => (
            <Reveal
              as="article"
              id={project.id}
              className="case-study-article"
              key={project.id}
            >
              {/* Top Case Study Meta Bar */}
              <header className="case-study-header">
                <div className="case-meta-left">
                  <span className="case-number">CASE STUDY {project.index}</span>
                  <span className="case-divider" aria-hidden="true">/</span>
                  <span className="case-category">{project.tag}</span>
                </div>
                <div className="case-meta-right">
                  <span className="case-year">{project.year}</span>
                </div>
              </header>

              {/* Title + Subtitle + Links Row */}
              <div className="case-title-row">
                <div>
                  <h3 className="case-title">{project.title}</h3>
                  <p className="case-subtitle">{project.subtitle}</p>
                </div>

                <div className="case-actions">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-btn case-btn-primary"
                    >
                      <span>Live Application</span>
                      <UiIcons.External />
                    </a>
                  )}
                  {project.code && (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-btn case-btn-secondary"
                    >
                      <UiIcons.Code />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Schematic / Visual Plate */}
              <figure className="case-visual-plate">
                <CaseStudyVisual type={project.diagramType} title={project.title} />
              </figure>

              {/* Three-Column Editorial Breakdown: Problem / Solution / Contributions */}
              <div className="case-details-grid">
                <div className="case-detail-col">
                  <h4 className="case-col-label">01 / The Problem</h4>
                  <p className="case-col-body">{project.problem}</p>
                </div>

                <div className="case-detail-col">
                  <h4 className="case-col-label">02 / Approach &amp; Solution</h4>
                  <p className="case-col-body">{project.solution}</p>
                </div>

                <div className="case-detail-col">
                  <h4 className="case-col-label">03 / My Contributions</h4>
                  <ul className="case-contributions-list">
                    {project.contributions.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technology Footer Bar */}
              <footer className="case-tech-footer">
                <span className="mono-label">Technologies &amp; Models</span>
                <div className="case-tech-tags">
                  {project.tags.map((t) => (
                    <span className="mono-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
