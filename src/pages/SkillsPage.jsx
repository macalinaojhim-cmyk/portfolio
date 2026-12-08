import { skillCategories, tools, toolsNote } from "../data/portfolio.js";
import BentoCard from "../components/BentoCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { NavIcons } from "../components/Icons.jsx";

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        kicker="Skills — Toolset"
        title="Skills and tools I build with."
        lead="Organized by domain — reflecting the tools I have used across academic coursework, self-directed projects, and my internship."
      />

      <div className="bento">
        {skillCategories.map((group) => (
          <BentoCard
            key={group.category}
            icon={NavIcons.Skills}
            title={group.category}
            desc={group.summary}
            index={group.index}
            className="span-6"
          >
            <ul className="skill-full-list">
              {group.items.map((item) => (
                <li className="skill-full-item" key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.context}</span>
                </li>
              ))}
            </ul>
          </BentoCard>
        ))}

        <BentoCard
          icon={NavIcons.Sparkles}
          title="Complete Toolset Index"
          desc="Everything I work with across projects and coursework."
          className="span-12"
        >
          <div className="chip-row">
            {tools.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          <p className="footnote">
            <span className="footnote-mark">NOTE —</span> {toolsNote}
          </p>
        </BentoCard>
      </div>
    </>
  );
}
