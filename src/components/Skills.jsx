import { skills } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

/** Home teaser card → full skill breakdown on /skills. */
export default function Skills() {
  return (
    <BentoCard
      id="skills"
      icon={NavIcons.Skills}
      title="Skills"
      desc="Languages and tools I build with."
      className="card-teaser span-4"
    >
      <div className="chip-row">
        {skills.map((s) => (
          <span className="chip" key={s.name}>
            {s.name}
          </span>
        ))}
      </div>

      <Link to="/skills" className="btn btn-primary btn-sm card-link">
        <span>View All Skills</span>
        <UiIcons.ArrowRight />
      </Link>
    </BentoCard>
  );
}
