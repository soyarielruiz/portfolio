import { projects } from '@/data/projects';
import { getFeaturedProjects } from '@/data/utils';
import { ProjectCard } from '@/features/projects/ProjectCard';

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mt-10">
      <h2 id="projects-heading" className="mb-6 text-2xl font-semibold leading-tight">Projects</h2>
      <div className="grid grid-cols-1 gap-4">
        {getFeaturedProjects(projects).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
