import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Language, Project } from '@/data/types';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import { MermaidDiagram } from '@/shared/ui/MermaidDiagram';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ProjectCardProps = {
  project: Project;
  lang: Language;
  t: ReturnType<typeof useLanguage>['t'];
};

export function ProjectCard({ project, lang, t }: ProjectCardProps) {
  const [expandedDecision, setExpandedDecision] = useState<number | null>(null);

  return (
    <Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-lg font-semibold leading-tight">{project.title[lang]}</h3>
        <p className="font-mono text-sm text-foreground-muted">{project.year}</p>
      </div>
      <p className="mt-2 max-w-2xl text-foreground-muted">{project.summary[lang]}</p>
      <p className="mt-2 text-sm">{project.role[lang]}</p>
      <ul aria-label={`${project.title[lang]}: ${t('stack')}`} className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => <li key={item}><Badge>{item}</Badge></li>)}
      </ul>
      <div aria-label={t('projects.metrics')} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {project.metrics?.map(({ label, value }) => (
          <div key={label.en} className="rounded-md border border-border p-3">
            <p className="font-mono text-lg text-foreground">{value[lang]}</p>
            <p className="mt-1 text-xs text-foreground-muted">{label[lang]}</p>
          </div>
        ))}
      </div>
      <section aria-label={`${project.title[lang]}: ${t('projects.decisions')}`} className="mt-5 border-t border-border pt-4">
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
                  className="flex min-h-11 w-full items-center gap-2 text-left font-semibold text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {expanded ? <ChevronDown aria-hidden="true" size={16} className="shrink-0" /> : <ChevronRight aria-hidden="true" size={16} className="shrink-0" />}
                  <span>{title[lang]}</span>
                </button>
                {expanded && <p id={detailId} className="max-w-2xl pb-2 text-sm text-foreground-muted">{detail[lang]}</p>}
              </li>
            );
          })}
        </ul>
      </section>
      {project.diagram && (
        <MermaidDiagram path={project.diagram} title={t('diagram.eventbrite.title')}
          loadError={t('diagram.error.load')} renderError={t('diagram.error.render')} />
      )}
    </Card>
  );
}
