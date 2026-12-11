import { experiences } from '@/data/experience';
import { filterByToggle } from '@/data/utils';
import { ExperienceCard } from '@/features/experience/ExperienceCard';
import type { ToggleType } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type ExperienceTimelineProps = Pick<ReturnType<typeof useLanguage>, 'lang' | 't'> & {
  activeToggle: ToggleType;
};

export function ExperienceTimeline({ activeToggle, lang, t }: ExperienceTimelineProps) {
  return (
    <section aria-labelledby="experience-heading" className="min-w-0">
      <h2 id="experience-heading" className="mb-6 mt-6 text-2xl font-semibold leading-tight text-foreground sm:mb-8 sm:text-3xl">
        {t('experience')}
      </h2>
      <ol className="space-y-6 border-l border-border pl-4 sm:pl-6">
        {filterByToggle(experiences, activeToggle).map((experience) => (
          <li key={experience.id}>
            <ExperienceCard experience={experience} lang={lang} t={t} />
          </li>
        ))}
      </ol>
    </section>
  );
}
