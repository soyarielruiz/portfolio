import { experiences } from '@/data/experience';
import { filterByToggle, formatDateRange } from '@/data/utils';
import { ToggleLabel } from '@/features/toggles/ToggleLabel';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import type { ToggleType } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ExperienceTimelineProps = Pick<ReturnType<typeof useLanguage>, 'lang' | 't'> & {
  activeToggle: ToggleType;
};

export function ExperienceTimeline({ activeToggle, lang, t }: ExperienceTimelineProps) {
  return (
    <section aria-labelledby="experience-heading" className="min-w-0">
      <h2 id="experience-heading" className="mb-6 text-2xl font-semibold leading-tight">
        {t('experience')}
      </h2>
      <ol className="space-y-6 border-l border-border pl-4 sm:pl-6">
        {filterByToggle(experiences, activeToggle).map((experience) => (
          <li key={experience.id}>
            <Card>
              <div className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-4">
                <div>
                  <h3 lang="en" className="text-lg font-semibold leading-tight">{experience.company}</h3>
                  <p lang="en" className="mt-1 text-foreground-muted">{experience.role}</p>
                </div>
                <p lang="en" className="font-mono text-sm text-foreground-muted">
                  {formatDateRange(experience.start, experience.end, lang)}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {experience.tags.map((tag) => (
                  <Badge key={tag}><ToggleLabel toggle={tag} t={t} /></Badge>
                ))}
              </div>
              <ul lang="en" className="mt-4 list-disc space-y-2 pl-5 text-sm sm:text-base">
                {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
