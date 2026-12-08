import { profile } from "../data/portfolio.js";
import { NavIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";

export default function About() {
  return (
    <BentoCard
      id="about"
      icon={NavIcons.About}
      title="About"
      desc="Who I am and how I work."
      className="span-4"
    >
      <p className="about-lead">{profile.aboutLead}</p>
      <p className="about-text">{profile.about[0]}</p>

      <div className="chip-row">
        {profile.badges.map((b) => (
          <span className="chip" key={b}>
            {b}
          </span>
        ))}
      </div>
    </BentoCard>
  );
}
