import { skillCategories, tools, toolsNote } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header-grid reveal">
          <div className="section-index-col">
            <span className="section-index">02 / Technical Skills</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-heading">
              Languages, mathematical tooling, and web technologies.
            </h2>
            <p className="section-subcopy">
              Organized by domain — reflecting the tools I have used across academic
              coursework, self-directed projects, and my 200-hour internship.
            </p>
          </div>
        </div>

        {/* Categorized Swiss Specification Grid */}
        <div className="skills-matrix">
          {skillCategories.map((group, idx) => (
            <Reveal
              as="article"
              className="skill-domain-block"
              key={group.index}
              delay={idx * 0.06}
            >
              <div className="domain-header">
                <span className="domain-index">{group.index}</span>
                <div>
                  <h3 className="domain-title">{group.category}</h3>
                  <p className="domain-summary">{group.summary}</p>
                </div>
              </div>

              <ul className="domain-list">
                {group.items.map((item) => (
                  <li className="domain-item" key={item.name}>
                    <span className="tech-name">{item.name}</span>
                    <span className="tech-context">{item.context}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Complete Technology Index Bar + Editorial Footnote */}
        <Reveal className="skills-footer-ledger">
          <div className="ledger-col-label">
            <span className="mono-label">Complete Toolset Index</span>
          </div>
          <div className="ledger-col-content">
            <div className="tool-tags-row">
              {tools.map((t) => (
                <span className="mono-tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <p className="skills-footnote">
              <span className="footnote-mark">NOTE —</span> {toolsNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
