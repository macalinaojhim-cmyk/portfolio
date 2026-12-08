import { experience } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

/** Home teaser card → full experience details on /about#experience. */
export default function Experience() {
  return (
    <BentoCard
      id="experience"
      icon={NavIcons.Experience}
      title="Experience"
      desc="Where I apply my skills in practice."
      className="card-teaser span-4"
    >
      <div className="teaser-list">
        {experience.map((item) => (
          <div className="teaser-row" key={item.role}>
            <div>
              <p className="teaser-row-title">{item.role}</p>
              <p className="teaser-row-sub">{item.company}</p>
            </div>
            <span className="teaser-row-num">{item.index}</span>
          </div>
        ))}
      </div>

      <Link to="/about" hash="#experience" className="btn btn-primary btn-sm card-link">
        <span>View Experience</span>
        <UiIcons.ArrowRight />
      </Link>
    </BentoCard>
  );
}
