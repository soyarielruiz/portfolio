import { ChevronRight } from 'lucide-react';
import { formatDateRange } from '@/data/utils';
import { ToggleLabel } from '@/features/toggles/ToggleLabel';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import type { Experience } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import { Reveal } from '@/shared/ui/Reveal';

type ExperienceCardProps = Pick<ReturnType<typeof useLanguage>, 'lang' | 't'> & {
  experience: Experience;
};

export function ExperienceCard({ experience, lang, t }: ExperienceCardProps) {
  const contributionsId = `${experience.id}-contributions`;

  return (
    <Reveal>
      <Card>
        <h3 className="text-lg font-semibold leading-[1.2] text-foreground">
          {experience.company[lang]}
        </h3>
        <p className="mt-2 text-sm text-foreground-muted">{experience.role[lang]}</p>
        <p lang="en" className="mt-1 mb-4 font-mono text-[13px] text-foreground-muted">
          {formatDateRange(experience.start, experience.end, lang)}
        </p>
        <div className="mb-5 flex flex-wrap gap-2">
          {experience.tags.map((tag) => (
            <Badge key={tag}><ToggleLabel toggle={tag} t={t} /></Badge>
          ))}
        </div>
        <h4 id={contributionsId} className="mb-3 text-sm font-medium text-foreground-muted">
          {t('experience.contributions')}
        </h4>
        <ul aria-labelledby={contributionsId} className="space-y-3">
          {experience.highlights.map((highlight) => (
            <li key={highlight.en} className="flex gap-2 text-[17px] leading-[1.65] text-foreground">
              <ChevronRight aria-hidden="true" size={14} className="mt-2 shrink-0 text-accent" />
              <span>{highlight[lang]}</span>
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  );
}
