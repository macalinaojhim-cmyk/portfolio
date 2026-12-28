import { education, experience, profile } from "../data/portfolio.js";
import BentoCard from "../components/BentoCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { NavIcons } from "../components/Icons.jsx";

export default function EducationPage() {
  const ojt = experience[0];

  return (
    <>
      <PageHeader
        kicker="Education — Academics"
        title="My academic foundation."
        lead={education.summary}
      />

      <div className="bento">
        <BentoCard
          icon={NavIcons.Education}
          title="Academic Profile"
          desc="Degree, school, and current status."
          className="span-6"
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
        </BentoCard>

        <BentoCard
          icon={NavIcons.Sparkles}
          title="Key Facts"
          desc="Focus areas, training, and current status."
          className="span-6"
        >
          <dl className="spec-list">
            {profile.specs.map((spec) => (
              <div className="spec-row" key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </BentoCard>

        <BentoCard
          icon={NavIcons.Experience}
          title="On-the-Job Training"
          desc="Practical industry training alongside my studies."
          className="span-12"
        >
          <article className="experience-item">
            <div className="experience-meta">
              <span className="chip chip-accent">{ojt.period}</span>
              {ojt.hours && <span className="experience-hours">{ojt.hours}</span>}
            </div>
            <h3 className="experience-role">{ojt.role}</h3>
            <p className="experience-company">{ojt.company}</p>
            <p className="experience-desc">{ojt.desc}</p>
            {ojt.contributions && (
              <ul className="case-contributions-list experience-contributions">
                {ojt.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            )}
          </article>
        </BentoCard>
      </div>
    </>
  );
}
