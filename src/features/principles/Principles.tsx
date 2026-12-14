import { experiences } from '@/data/experience';
import { Reveal } from '@/shared/ui/Reveal';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type PrinciplesProps = {
  lang: Language;
  t: ReturnType<typeof useLanguage>['t'];
};

const principles = [
  { id: 'design', company: 'eventbrite', metricIndex: 0 },
  { id: 'business', company: 'fravega-tech', metricIndex: 1 },
  { id: 'measure', company: 'mercado-libre', metricIndex: 1 },
] as const;

export function Principles({ lang, t }: PrinciplesProps) {
  return (
    <section id="principles" aria-labelledby="principles-heading" className="border-t border-border py-12 md:py-20">
      <Reveal>
        <h2 id="principles-heading" className="mb-8 text-2xl font-semibold leading-[1.2] text-foreground md:text-[28px]">{t('principles.title')}</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {principles.map(({ id, company, metricIndex }) => {
          const experience = experiences.find((item) => item.id === company);
          if (!experience) throw new Error(`Missing experience: ${company}`);
          return (
            <Reveal key={id}>
              <article className="h-full rounded-xl border border-border bg-[var(--bg-card)] p-5 md:p-8">
                <h3 className="text-lg font-semibold leading-[1.2]">{t(`principles.${id}.title`)}</h3>
                <p className="mt-4 text-[17px] leading-[1.65] text-foreground-muted">{t(`principles.${id}.description`)}</p>
                {id === 'measure' && <p className="mt-4 text-[17px] leading-[1.65] text-foreground-muted">{t('principles.measure.features')}</p>}
                <p className="mt-4 font-mono text-sm text-foreground">{experience.company[lang]}: {experience.highlights[metricIndex][lang]}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
