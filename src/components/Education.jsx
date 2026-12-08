import { education } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

/** Home teaser card → full academic details on /education. */
export default function Education() {
  return (
    <BentoCard
      id="education"
      icon={NavIcons.Education}
      title="Education"
      desc="My academic foundation."
      className="card-teaser span-4"
    >
      <div className="edu-block">
        <h3 className="edu-degree">{education.degree}</h3>
        <p className="edu-school">{education.school}</p>
        <p className="edu-status">
          <span className="status-dot" aria-hidden="true" />
          {education.status}
        </p>
      </div>

      <Link to="/education" className="btn btn-primary btn-sm card-link">
        <span>View Details</span>
        <UiIcons.ArrowRight />
      </Link>
    </BentoCard>
  );
}
