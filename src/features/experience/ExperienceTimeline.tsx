import { experiences } from '@/data/experience';
import { filterByToggle } from '@/data/utils';
import { ExperienceCard } from '@/features/experience/ExperienceCard';
import type { ToggleType } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import { Reveal } from '@/shared/ui/Reveal';

type ExperienceTimelineProps = Pick<ReturnType<typeof useLanguage>, 'lang' | 't'> & {
  activeToggle: ToggleType;
};

export function ExperienceTimeline({ activeToggle, lang, t }: ExperienceTimelineProps) {
  return (
    <section aria-labelledby="experience-heading" className="min-w-0">
      <Reveal>
        <h2 id="experience-heading" className="mb-8 mt-8 text-2xl font-semibold leading-[1.2] text-foreground md:text-[28px]">
          {t('experience')}
        </h2>
      </Reveal>
      <ol className="space-y-8">
        {filterByToggle(experiences, activeToggle).map((experience) => (
          <li key={experience.id}>
            <ExperienceCard experience={experience} lang={lang} t={t} />
          </li>
        ))}
      </ol>
    </section>
  );
}
