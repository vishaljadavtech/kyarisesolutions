import SectionHeading from "@/components/ui/SectionHeading";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ArchiveList from "@/components/projects/ArchiveList";
import { featuredProjects, otherProjects } from "@/data/projects";

export default function Projects({ headingLevel = "h2" } = {}) {
  return (
    <section className="section section--rule" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading level={headingLevel}
          id="projects-title"
          eyebrow="Selected projects"
          title="Work we are proud to show."
          lead="Three featured case studies, followed by earlier client work. Each project links to the real product or to a screenshot of it."
        />

        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} index={index + 1} flip={index % 2 === 1} />
        ))}

        <div className="archive-head">
          <p className="eyebrow">Also delivered</p>
        </div>
        <ArchiveList projects={otherProjects} />
      </div>
    </section>
  );
}
