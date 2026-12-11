import { projects } from '@/data/projects';
import { dictionary } from '@/data/i18n';
import { getFeaturedProjects } from '@/data/utils';
import { ProjectCard } from '@/features/projects/ProjectCard';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ProjectsSectionProps = { lang?: Language; t?: ReturnType<typeof useLanguage>['t'] };

export function ProjectsSection({ lang = 'en', t = (key) => dictionary[lang][key] }: ProjectsSectionProps) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-border py-12 sm:py-16 lg:py-20">
      <h2 id="projects-heading" className="mb-6 text-2xl font-semibold leading-tight text-foreground sm:mb-8 sm:text-3xl">{t('projects')}</h2>
      <div className="grid grid-cols-1 gap-4">
        {getFeaturedProjects(projects).map((project) => (
          <ProjectCard key={project.slug} project={project} lang={lang} t={t} />
        ))}
      </div>
    </section>
  );
}
