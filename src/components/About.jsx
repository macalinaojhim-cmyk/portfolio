import { profile } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

/** Home teaser card → full story on /about. */
export default function About() {
  return (
    <BentoCard
      id="about"
      icon={NavIcons.About}
      title="About"
      desc="Who I am and how I work."
      className="card-teaser span-5"
    >
      <p className="teaser-text">{profile.heroDesc}</p>

      <div className="chip-row">
        {profile.badges.map((b) => (
          <span className="chip" key={b}>
            {b}
          </span>
        ))}
      </div>

      <Link to="/about" className="btn btn-primary btn-sm card-link">
        <span>More About Me</span>
        <UiIcons.ArrowRight />
      </Link>
    </BentoCard>
  );
}
