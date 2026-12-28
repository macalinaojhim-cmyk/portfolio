import { UiIcons } from "./Icons.jsx";
import Reveal from "./Reveal.jsx";
import inventoryDashboard from "../assets/inventory-dashboard.jpg";

// Authentic deployed-app screenshots, keyed by each project's `screenshot`
// field in src/data/portfolio.js. Projects without an entry fall back to
// their mathematical illustration (CaseStudyVisual).
const SCREENSHOTS = {
  "inventory-dashboard": {
    src: inventoryDashboard,
    alt: "Screenshot of the deployed Inventory Management System dashboard — total products, low-stock alerts, and recent products with EOQ, EOI, and reorder point values",
    caption: "Deployed Inventory Management System — dashboard",
  },
};

/**
 * Primary project visual: the authentic app screenshot when one is
 * available, otherwise the case-study diagram.
 */
export function ProjectVisual({ project }) {
  const shot = project.screenshot ? SCREENSHOTS[project.screenshot] : null;
  if (shot) {
    return (
      <img
        className="project-screenshot"
        src={shot.src}
        alt={shot.alt}
        width="648"
        height="588"
        loading="lazy"
      />
    );
  }
  return <CaseStudyVisual type={project.diagramType} title={project.title} />;
}

export function CaseStudyVisual({ type, title }) {
  if (type === "inventory") {
    return (
      <svg
        viewBox="0 0 640 340"
        className="case-diagram-svg"
        role="img"
        aria-label={`${title} — EOQ and Reorder Point model diagram`}
      >
        {/* Background paper */}
        <rect width="640" height="340" fill="#FBF9F5" />

        {/* Subtle coordinate grid */}
        <g stroke="#E6E0D4" strokeWidth="1">
          <line x1="60" y1="40" x2="60" y2="270" />
          <line x1="60" y1="270" x2="600" y2="270" />
          <line x1="60" y1="95" x2="600" y2="95" strokeDasharray="3 3" />
          <line x1="60" y1="185" x2="600" y2="185" strokeDasharray="4 4" stroke="#D96A2B" />
          <line x1="220" y1="40" x2="220" y2="270" strokeDasharray="3 3" />
          <line x1="380" y1="40" x2="380" y2="270" strokeDasharray="3 3" />
          <line x1="540" y1="40" x2="540" y2="270" strokeDasharray="3 3" />
        </g>

        {/* Top header bar */}
        <text x="60" y="26" fill="#6E7480" fontSize="10" fontFamily="JetBrains Mono, monospace">
          EOQ / ROP INVENTORY REPLENISHMENT MODEL
        </text>
        <text x="600" y="26" fill="#D96A2B" fontSize="10" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          Q* = √(2DS / H)
        </text>

        {/* Sawtooth Inventory Depletion Curve */}
        <polyline
          fill="none"
          stroke="#16233F"
          strokeWidth="2.2"
          points="60,75 220,245 220,75 380,245 380,75 540,245 540,75 595,135"
        />

        {/* Reorder Point (ROP) threshold markers */}
        <circle cx="164" cy="185" r="4.5" fill="#D96A2B" />
        <circle cx="324" cy="185" r="4.5" fill="#D96A2B" />
        <circle cx="484" cy="185" r="4.5" fill="#D96A2B" />

        {/* ROP Label */}
        <rect x="470" y="160" width="124" height="19" fill="#FBF9F5" stroke="#D96A2B" strokeWidth="1" />
        <text x="532" y="173" fill="#D96A2B" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          ROP = ⌊d × L⌋
        </text>

        {/* Lead Time Bracket */}
        <line x1="164" y1="256" x2="220" y2="256" stroke="#D96A2B" strokeWidth="1.5" />
        <text x="192" y="266" fill="#D96A2B" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          LEAD TIME (L)
        </text>

        {/* Axis labels */}
        <text x="50" y="80" fill="#6E7480" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          Q*
        </text>
        <text x="50" y="188" fill="#D96A2B" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="end">
          ROP
        </text>

        {/* Bottom mini status ledger */}
        <rect x="60" y="288" width="540" height="34" fill="#F3EFE7" stroke="#E6E0D4" strokeWidth="1" />
        <text x="74" y="309" fill="#16233F" fontSize="10" fontFamily="JetBrains Mono, monospace">
          MODULES: CRUD STOCK LEDGER  ·  EOQ CALCULATOR  ·  ROP RESTOCK ALERTS  ·  POSTGRESQL STORAGE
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
      <rect width="640" height="340" fill="#FBF9F5" />

      {/* Top header */}
      <text x="48" y="28" fill="#6E7480" fontSize="10" fontFamily="JetBrains Mono, monospace">
        TWO-STAGE FLOW SHOP SEQUENCE OPTIMIZATION
      </text>
      <text x="592" y="28" fill="#D96A2B" fontSize="10" fontFamily="JetBrains Mono, monospace" textAnchor="end">
        MINIMIZE MAKESPAN (C_max)
      </text>

      {/* Divider line */}
      <line x1="48" y1="40" x2="592" y2="40" stroke="#E6E0D4" strokeWidth="1" />

      {/* Section 1: Unoptimized Sequence */}
      <text x="48" y="64" fill="#6E7480" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        UNOPTIMIZED ORDER (IDLE BOTTLENECKS)
      </text>

      <text x="48" y="92" fill="#16233F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PRINT
      </text>
      <rect x="115" y="78" width="110" height="20" fill="#16233F" />
      <text x="170" y="92" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB A (LONG)
      </text>
      <rect x="229" y="78" width="60" height="20" fill="#6E7480" />
      <text x="259" y="92" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB B
      </text>
      <rect x="293" y="78" width="95" height="20" fill="#16233F" />
      <text x="340" y="92" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB C
      </text>

      <text x="48" y="122" fill="#16233F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LAMINATE
      </text>
      <rect x="115" y="108" width="110" height="20" fill="none" stroke="#D96A2B" strokeDasharray="3 3" />
      <text x="170" y="122" fill="#D96A2B" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        IDLE WAIT
      </text>
      <rect x="229" y="108" width="85" height="20" fill="#16233F" />
      <rect x="318" y="108" width="66" height="20" fill="none" stroke="#D96A2B" strokeDasharray="3 3" />
      <text x="351" y="122" fill="#D96A2B" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        IDLE
      </text>
      <rect x="388" y="108" width="145" height="20" fill="#6E7480" />
      <text x="545" y="122" fill="#D96A2B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        END
      </text>

      {/* Mid rule */}
      <line x1="48" y1="152" x2="592" y2="152" stroke="#E6E0D4" strokeWidth="1" />

      {/* Section 2: Optimized Sequence */}
      <text x="48" y="176" fill="#D96A2B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        OPTIMIZED SEQUENCE (REDUCED IDLE TIME &amp; EARLIER COMPLETION)
      </text>

      <text x="48" y="206" fill="#16233F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        PRINT
      </text>
      <rect x="115" y="192" width="58" height="20" fill="#D96A2B" />
      <text x="144" y="206" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB B
      </text>
      <rect x="177" y="192" width="95" height="20" fill="#16233F" />
      <text x="224" y="206" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB C
      </text>
      <rect x="276" y="192" width="110" height="20" fill="#6E7480" />
      <text x="331" y="206" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB A
      </text>

      <text x="48" y="236" fill="#16233F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LAMINATE
      </text>
      <rect x="115" y="222" width="58" height="20" fill="none" stroke="#E6E0D4" strokeDasharray="3 3" />
      <rect x="177" y="222" width="90" height="20" fill="#D96A2B" />
      <text x="222" y="236" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB B
      </text>
      <rect x="271" y="222" width="100" height="20" fill="#16233F" />
      <text x="321" y="236" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB C
      </text>
      <rect x="375" y="222" width="82" height="20" fill="#6E7480" />
      <text x="416" y="236" fill="#FBF9F5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        JOB A
      </text>
      <text x="470" y="236" fill="#16233F" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        OPTIMAL END
      </text>

      {/* Bottom pipeline bar */}
      <rect x="48" y="282" width="544" height="34" fill="#F3EFE7" stroke="#E6E0D4" strokeWidth="1" />
      <text x="64" y="303" fill="#16233F" fontSize="10" fontFamily="JetBrains Mono, monospace">
        PIPELINE: JOB INPUT (PANDAS)  →  SEQUENCE SOLVER (NUMPY)  →  STREAMLIT DASHBOARD
      </text>
    </svg>
  );
}

function ProjectCard({ project, detailed = false }) {
  return (
    <Reveal
      as="article"
      id={project.id}
      className={`card project-card ${detailed ? "span-12 project-card-full" : "span-6"}`}
    >
      <header className="card-head">
        <span className="card-icon" aria-hidden="true">
          <UiIcons.Code />
        </span>
        <div className="card-head-text">
          <h2 className="card-title">Projects</h2>
          <p className="card-desc">{project.tag}</p>
        </div>
        <span className="card-index">{project.index}</span>
      </header>

      <div className="card-body">
        <figure className="project-visual">
          <ProjectVisual project={project} />
          {project.screenshot && detailed && (
            <figcaption className="project-visual-caption">
              {SCREENSHOTS[project.screenshot].caption}
            </figcaption>
          )}
        </figure>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.description}</p>

        {detailed && (
          <div className="case-details">
            <div className="case-detail-col">
              <h4 className="case-col-label">The Problem</h4>
              <p className="case-col-body">{project.problem}</p>
            </div>
            <div className="case-detail-col">
              <h4 className="case-col-label">Approach &amp; Solution</h4>
              <p className="case-col-body">{project.solution}</p>
            </div>
            <div className="case-detail-col">
              <h4 className="case-col-label">My Contributions</h4>
              <ul className="case-contributions-list">
                {project.contributions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {detailed && project.features && (
          <div className="case-features">
            <h4 className="case-col-label">Key Features</h4>
            <div className="chip-row">
              {project.features.map((f) => (
                <span className="chip" key={f}>
                  {f}
                </span>
              ))}
            </div>
          </div>
        )}

        {detailed && project.screenshot && (
          <figure className="project-visual project-supporting-visual">
            <CaseStudyVisual type={project.diagramType} title={project.title} />
            <figcaption className="project-visual-caption">
              Supporting visual — the EOQ / ROP replenishment model behind the
              dashboard indicators
            </figcaption>
          </figure>
        )}

        <div className="chip-row">
          {project.tags.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="project-links">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              aria-label={`${project.liveLabel || "Live Application"} — ${project.title} (opens in a new tab)`}
            >
              <span>{project.liveLabel || "Live Application"}</span>
              <UiIcons.External />
            </a>
          )}
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
              aria-label={`${project.codeLabel || "Source Code"} — ${project.title} (opens in a new tab)`}
            >
              <UiIcons.Code />
              <span>{project.codeLabel || "Source Code"}</span>
            </a>
          )}
          {project.backendCode && (
            <a
              href={project.backendCode}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
              aria-label={`Backend Repository — ${project.title} (opens in a new tab)`}
            >
              <UiIcons.Code />
              <span>Backend Repository</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default ProjectCard;
