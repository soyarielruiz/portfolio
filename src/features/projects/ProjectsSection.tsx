import { projects } from '@/data/projects';
import { dictionary } from '@/data/i18n';
import { getFeaturedProjects } from '@/data/utils';
import { ProjectCard } from '@/features/projects/ProjectCard';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import { Reveal } from '@/shared/ui/Reveal';

type ProjectsSectionProps = { lang?: Language; t?: ReturnType<typeof useLanguage>['t'] };

export function ProjectsSection({ lang = 'en', t = (key) => dictionary[lang][key] }: ProjectsSectionProps) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-border py-12 md:py-20">
      <Reveal>
        <h2 id="projects-heading" className="mb-8 text-2xl font-semibold leading-[1.2] text-foreground md:text-[28px]">{t('projects')}</h2>
      </Reveal>
      <div className="grid min-w-0 grid-cols-1 gap-8">
        {getFeaturedProjects(projects).map((project) => (
          <ProjectCard key={project.slug} project={project} lang={lang} t={t} />
        ))}
      </div>
    </section>
  );
}
