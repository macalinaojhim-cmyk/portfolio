import { skillCategories } from "../data/portfolio.js";
import { NavIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

export default function Skills() {
  return (
    <BentoCard
      id="skills"
      icon={NavIcons.Skills}
      title="Skills"
      desc="Languages and tools I build with."
      className="span-4"
    >
      <div className="skills-groups">
        {skillCategories.map((group) => (
          <div className="skill-group" key={group.category}>
            <h3 className="skill-group-title">{group.category}</h3>
            <div className="chip-row">
              {group.items.map((item) => (
                <span className="chip" key={item.name}>
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
