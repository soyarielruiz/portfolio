import { useState } from 'react';
import { AlertTriangle, CheckCircle, ChevronDown, ChevronRight, Lightbulb, Target } from 'lucide-react';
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
  const [expanded, setExpanded] = useState(false);
  const contributionsId = `${experience.id}-contributions`;
  const narrativeId = `${experience.id}-narrative`;
  const narrative = [
    { key: 'context', icon: Lightbulb },
    { key: 'problem', icon: AlertTriangle },
    { key: 'solution', icon: CheckCircle },
    { key: 'learning', icon: Target },
  ] as const;
  const hasNarrative = narrative.some(({ key }) => experience[key]);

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
        {hasNarrative && (
          <>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={narrativeId}
              onClick={() => setExpanded(!expanded)}
              className="mt-4 flex min-h-11 items-center gap-2 text-left font-semibold text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              {expanded ? <ChevronDown aria-hidden="true" size={16} /> : <ChevronRight aria-hidden="true" size={16} />}
              {t(expanded ? 'experience.readLess' : 'experience.readMore')}
            </button>
            <div
              id={narrativeId}
              aria-hidden={!expanded}
              className={`grid motion-safe:transition-[grid-template-rows,visibility] motion-safe:duration-200 motion-safe:ease-out ${expanded ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="space-y-5 pt-4">
                  {narrative.map(({ key, icon: Icon }) => {
                    const text = experience[key];
                    return text && (
                      <section key={key}>
                        <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                          <Icon aria-hidden="true" size={16} />
                          {t(`experience.${key}`)}
                        </h4>
                        <p className="mt-2 break-words text-[17px] leading-[1.65] text-foreground-muted">{text[lang]}</p>
                      </section>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </Card>
    </Reveal>
  );
}
