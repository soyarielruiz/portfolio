import { stack } from '@/data/stack';
import { dictionary } from '@/data/i18n';
import { getStackByDomain } from '@/data/utils';
import Badge from '@/shared/ui/Badge';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type StackSectionProps = { lang?: Language; t?: ReturnType<typeof useLanguage>['t'] };

export function StackSection({ lang = 'en', t = (key) => dictionary[lang][key] }: StackSectionProps) {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="border-t border-border py-12 sm:py-16 lg:py-20">
      <h2 id="stack-heading" className="mb-6 text-2xl font-semibold leading-tight text-foreground sm:mb-8 sm:text-3xl">{t('stack')}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {getStackByDomain(stack).map(({ domain, items }) => (
          <article key={domain.en} className="rounded-md border border-border bg-background-subtle p-4 sm:p-5">
            <h3 className="mb-3 text-base font-semibold leading-tight">{domain[lang]}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map(({ name, note }) => (
                <li key={name.en}>
                  <Badge>
                    <span lang="en">{name[lang]}</span>
                    {note && note[lang] !== name[lang] && <span className="ml-2 text-foreground">{note[lang]}</span>}
                  </Badge>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
