import { projects } from "../data/portfolio.js";
import PageHeader from "../components/PageHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        kicker="Projects — Project Gallery"
        title="Complete project gallery."
        lead="Practical applications combining analytical models, operations research, and web development to solve real operational problems — with full breakdowns of the problem, approach, and my contributions."
      />

      <div className="bento">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} detailed />
        ))}
      </div>
    </>
  );
}
