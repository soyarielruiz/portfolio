import { lazy, Suspense, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Language, Project } from '@/data/types';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import { useIntersectionObserver } from '@/shared/hooks/useIntersectionObserver';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import { Reveal } from '@/shared/ui/Reveal';

const MermaidDiagram = lazy(() =>
  import('@/shared/ui/MermaidDiagram').then((module) => ({ default: module.MermaidDiagram })),
);

type ProjectCardProps = {
  project: Project;
  lang: Language;
  t: ReturnType<typeof useLanguage>['t'];
};

export function ProjectCard({ project, lang, t }: ProjectCardProps) {
  const [expandedDecision, setExpandedDecision] = useState<number | null>(null);
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.1,
    disabled: !project.diagram,
  });

  return (
    <Reveal>
      <div ref={ref}>
      <Card>
        <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-start md:justify-between">
          <h3 className="min-w-0 break-words text-lg font-semibold leading-[1.2]">{project.title[lang]}</h3>
          <p className="shrink-0 font-mono text-[13px] text-foreground-muted">{project.year}</p>
        </div>
        <p className="mt-3 max-w-2xl text-[17px] leading-[1.65] text-foreground-muted">{project.summary[lang]}</p>
        <p className="mt-2 text-sm text-foreground-muted">{project.role[lang]}</p>
        <ul aria-label={`${project.title[lang]}: ${t('stack')}`} className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => <li key={item}><Badge>{item}</Badge></li>)}
        </ul>
        <div aria-label={t('projects.metrics')} className="mt-6 grid min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
          {project.metrics?.map(({ label, value }) => (
            <div key={label.en} className="min-w-0 rounded-xl border border-border bg-background-subtle p-4">
              <p className="break-words font-mono text-lg text-accent">{value[lang]}</p>
              <p className="mt-1 text-sm text-foreground-muted">{label[lang]}</p>
            </div>
          ))}
        </div>
        <section aria-label={`${project.title[lang]}: ${t('projects.decisions')}`} className="mt-6 border-t border-border pt-5">
          <h4 className="mb-2 font-semibold">{t('projects.decisions')}</h4>
          <ul className="space-y-2">
            {project.decisions.map(({ title, detail }, index) => {
              const expanded = expandedDecision === index;
              const detailId = `${project.slug}-${index}-detail`;
              return (
                <li key={title.en}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={expanded ? detailId : undefined}
                    onClick={() => setExpandedDecision(expanded ? null : index)}
                    className="flex min-h-11 w-full items-center gap-2 text-left font-semibold text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    {expanded ? <ChevronDown aria-hidden="true" size={16} className="shrink-0" /> : <ChevronRight aria-hidden="true" size={16} className="shrink-0" />}
                    <span>{title[lang]}</span>
                  </button>
                  {expanded && <p id={detailId} className="max-w-2xl break-words pb-2 text-sm leading-[1.65] text-foreground-muted">{detail[lang]}</p>}
                </li>
              );
            })}
          </ul>
        </section>
        {project.diagram && isIntersecting && (
          <Suspense fallback={<div aria-busy="true" className="mt-6 min-h-11 rounded-xl bg-background-subtle" />}>
            <MermaidDiagram path={project.diagram} title={t('diagram.eventbrite.title')}
              loadError={t('diagram.error.load')} renderError={t('diagram.error.render')} />
          </Suspense>
        )}
      </Card>
      </div>
    </Reveal>
  );
}
