import { useState } from 'react';
import type { Project } from '@/data/types';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import { MermaidDiagram } from '@/shared/ui/MermaidDiagram';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const [expandedDecision, setExpandedDecision] = useState<string | null>(null);

  return (
    <Card>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-lg font-semibold leading-tight">{project.title}</h3>
        <p className="font-mono text-sm text-foreground-muted">{project.year}</p>
      </div>
      <p className="mt-2 text-foreground-muted">{project.summary}</p>
      <p className="mt-2 text-sm">{project.role}</p>
      <ul aria-label={`${project.title} technology stack`} className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => <li key={item}><Badge>{item}</Badge></li>)}
      </ul>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {project.metrics?.map(({ label, value }) => (
          <div key={label} className="rounded-md border border-border p-3">
            <p className="font-mono text-lg font-semibold">{value}</p>
            <p className="mt-1 text-sm text-foreground-muted">{label}</p>
          </div>
        ))}
      </div>
      <section aria-label={`${project.title} decisions`} className="mt-5 border-t border-border pt-4">
        <h4 className="mb-2 font-semibold">Decisions</h4>
        <ul className="space-y-2">
          {project.decisions.map(({ title, detail }) => {
            const expanded = expandedDecision === title;
            const detailId = `${project.slug}-${title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`;
            return (
              <li key={title}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={detailId}
                  onClick={() => setExpandedDecision(expanded ? null : title)}
                  className="min-h-11 w-full text-left font-semibold text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {title}
                </button>
                {expanded && <p id={detailId} className="pb-2 text-sm text-foreground-muted">{detail}</p>}
              </li>
            );
          })}
        </ul>
      </section>
      {project.diagram && (
        <MermaidDiagram path={project.diagram} title={`${project.title} architecture`} />
      )}
    </Card>
  );
}
