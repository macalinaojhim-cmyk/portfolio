import { experience } from "../data/portfolio.js";
import { NavIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

export default function Experience() {
  return (
    <BentoCard
      id="experience"
      icon={NavIcons.Experience}
      title="Experience"
      desc="Where I apply my skills in practice."
      className="span-7"
    >
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-item" key={item.role}>
            <div className="experience-meta">
              <span className="chip chip-accent">{item.period}</span>
              {item.hours && <span className="experience-hours">{item.hours}</span>}
              {item.current && <span className="chip chip-current">Current</span>}
            </div>
            <h3 className="experience-role">{item.role}</h3>
            <p className="experience-company">{item.company}</p>
            <p className="experience-desc">{item.desc}</p>
          </article>
        ))}
      </div>
    </BentoCard>
  );
}
