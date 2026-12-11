import { ChevronRight } from 'lucide-react';
import { formatDateRange } from '@/data/utils';
import { ToggleLabel } from '@/features/toggles/ToggleLabel';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import type { Experience } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ExperienceCardProps = Pick<ReturnType<typeof useLanguage>, 'lang' | 't'> & {
  experience: Experience;
};

export function ExperienceCard({ experience, lang, t }: ExperienceCardProps) {
  const contributionsId = `${experience.id}-contributions`;

  return (
    <Card>
      <h3 lang="en" className="text-lg font-semibold leading-tight text-foreground">
        {experience.company}
      </h3>
      <p lang="en" className="mb-1 text-sm text-foreground-muted">{experience.role}</p>
      <p lang="en" className="mb-3 font-mono text-xs text-foreground-muted">
        {formatDateRange(experience.start, experience.end, lang)}
      </p>
      <div className="mb-4 flex flex-wrap gap-2">
        {experience.tags.map((tag) => (
          <Badge key={tag}><ToggleLabel toggle={tag} t={t} /></Badge>
        ))}
      </div>
      <h4 id={contributionsId} className="mb-2 text-xs font-medium uppercase tracking-wide text-foreground-muted">
        {t('experience.contributions')}
      </h4>
      <ul
        lang="en"
        aria-labelledby={contributionsId}
        className="relative space-y-2 pl-4 before:absolute before:inset-y-0 before:left-0 before:border-l-2 before:border-accent before:opacity-30"
      >
        {experience.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-foreground">
            <ChevronRight aria-hidden="true" size={14} className="mt-1 shrink-0 text-accent" />
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
