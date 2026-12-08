import { projects } from "../data/portfolio.js";
import { Link } from "../lib/router.jsx";
import { NavIcons, UiIcons } from "./Icons.jsx";
import BentoCard from "./BentoCard.jsx";
import { CaseStudyVisual } from "./ProjectCard.jsx";

/**
 * Home teaser card: compact previews of selected projects,
 * linking to the complete gallery on /projects.
 */
export default function Projects() {
  const featured = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <BentoCard
      id="projects"
      icon={NavIcons.Projects}
      title="Projects"
      desc="Selected case studies in mathematical software."
      className="card-teaser span-7"
    >
      <div className="teaser-thumbs">
        {featured.map((p) => (
          <figure className="teaser-thumb" key={p.id}>
            <CaseStudyVisual type={p.diagramType} title={p.title} />
            <figcaption>{p.title}</figcaption>
          </figure>
        ))}
      </div>

      <Link to="/projects" className="btn btn-primary btn-sm card-link">
        <span>View All Projects</span>
        <UiIcons.ArrowRight />
      </Link>
    </BentoCard>
  );
}
