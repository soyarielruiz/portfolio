import { stack } from '@/data/stack';
import { dictionary } from '@/data/i18n';
import { getStackByDomain } from '@/data/utils';
import Badge from '@/shared/ui/Badge';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import { Reveal } from '@/shared/ui/Reveal';

type StackSectionProps = { lang?: Language; t?: ReturnType<typeof useLanguage>['t'] };

export function StackSection({ lang = 'en', t = (key) => dictionary[lang][key] }: StackSectionProps) {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="border-t border-border py-12 md:py-20">
      <Reveal>
        <h2 id="stack-heading" className="mb-8 text-2xl font-semibold leading-[1.2] text-foreground md:text-[28px]">{t('stack')}</h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {getStackByDomain(stack).map(({ domain, items }) => (
          <Reveal key={domain.en}>
            <article className="h-full rounded-xl border border-border bg-[var(--bg-card)] p-5 md:p-8">
              <h3 className="mb-4 text-lg font-semibold leading-[1.2]">{domain[lang]}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map(({ name, note }) => (
                  <li key={name.en}>
                    <Badge>
                      <span lang="en" className="text-foreground">{name[lang]}</span>
                      {note && note[lang] !== name[lang] && <span className="text-foreground-muted"> — {note[lang]}</span>}
                    </Badge>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
