import { experience, profile } from "../data/portfolio.js";
import BentoCard from "../components/BentoCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { NavIcons } from "../components/Icons.jsx";

function ExperienceItem({ item }) {
  return (
    <article className="experience-item">
      <div className="experience-meta">
        <span className="chip chip-accent">{item.period}</span>
        {item.hours && <span className="experience-hours">{item.hours}</span>}
        {item.current && <span className="chip chip-current">Current</span>}
      </div>
      <h3 className="experience-role">{item.role}</h3>
      <p className="experience-company">{item.company}</p>
      <p className="experience-desc">{item.desc}</p>
      {item.contributions && (
        <ul className="case-contributions-list experience-contributions">
          {item.contributions.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="About — Background"
        title="Who I am and how I work."
        lead={profile.aboutLead}
      />

      <div className="bento">
        <BentoCard
          icon={NavIcons.About}
          title="My Story"
          desc="From mathematics to software."
          className="span-7"
        >
          {profile.about.map((paragraph, i) => (
            <p className="about-text" key={i}>
              {paragraph}
            </p>
          ))}
        </BentoCard>

        <BentoCard
          icon={NavIcons.Education}
          title="Quick Facts"
          desc="The essentials at a glance."
          className="span-5"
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
          icon={NavIcons.Sparkles}
          title="Core Focus & Approach"
          desc="How I break down problems and build solutions."
          className="span-12"
        >
          <div className="pillars-grid">
            {profile.pillars.map((pillar) => (
              <article className="pillar-cell" key={pillar.index}>
                <span className="pillar-index">{pillar.index}</span>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-detail">{pillar.detail}</p>
              </article>
            ))}
          </div>
        </BentoCard>

        <BentoCard
          id="experience"
          icon={NavIcons.Experience}
          title="Experience"
          desc="Where I apply my skills in practice."
          className="span-12"
        >
          <div className="experience-list">
            {experience.map((item) => (
              <ExperienceItem item={item} key={item.role} />
            ))}
          </div>
        </BentoCard>
      </div>
    </>
  );
}
