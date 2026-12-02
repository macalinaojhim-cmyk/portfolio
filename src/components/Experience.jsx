import { experience } from "../data/portfolio.js";
import Reveal from "./Reveal.jsx";

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-header-grid reveal">
          <div className="section-index-col">
            <span className="section-index">04 / Experience</span>
          </div>
          <div className="section-title-col">
            <h2 className="section-heading">
              Practical training and continuous development.
            </h2>
          </div>
        </div>

        <div className="experience-ledger">
          {experience.map((item, i) => (
            <Reveal
              as="article"
              className="experience-row"
              key={item.role}
              delay={i * 0.08}
            >
              <div className="exp-meta-col">
                <span className="exp-index">{item.index}</span>
                <div>
                  <span className="exp-period">{item.period}</span>
                  {item.hours && <span className="exp-hours">{item.hours}</span>}
                </div>
              </div>

              <div className="exp-content-col">
                <div className="exp-title-group">
                  <h3 className="exp-role">{item.role}</h3>
                  <p className="exp-company">{item.company}</p>
                </div>
                <p className="exp-desc">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
