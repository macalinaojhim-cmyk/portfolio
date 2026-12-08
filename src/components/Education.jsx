import { education, profile } from "../data/portfolio.js";
import { NavIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

export default function Education() {
  return (
    <BentoCard
      id="education"
      icon={NavIcons.Education}
      title="Education"
      desc="My academic foundation."
      className="span-4"
    >
      <div className="edu-block">
        <h3 className="edu-degree">{education.degree}</h3>
        <p className="edu-school">{education.school}</p>
        <p className="edu-status">
          <span className="status-dot" aria-hidden="true" />
          {education.status}
        </p>
      </div>

      <div className="chip-row">
        {education.focus.map((f) => (
          <span className="chip" key={f}>
            {f}
          </span>
        ))}
      </div>

      <dl className="spec-list">
        {profile.specs.map((spec) => (
          <div className="spec-row" key={spec.label}>
            <dt>{spec.label}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </BentoCard>
  );
}
