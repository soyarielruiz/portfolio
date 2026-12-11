import { stack } from '@/data/stack';
import { dictionary } from '@/data/i18n';
import { getStackByDomain } from '@/data/utils';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';
import type { TranslationKey } from '@/data/i18n';
import type { useLanguage } from '@/shared/hooks/useLanguage';

const domains: Record<string, TranslationKey> = {
  Languages: 'stack.domains.languages',
  Backend: 'stack.domains.backend',
  Data: 'stack.domains.data',
  'Infra & Cloud': 'stack.domains.infra',
  Observability: 'stack.domains.observability',
  Frontend: 'stack.domains.frontend',
  'Messaging & Async': 'stack.domains.messaging',
  'AI Engineering': 'stack.domains.ai',
  Testing: 'stack.domains.testing',
  Product: 'stack.domains.product',
};

type StackSectionProps = { t?: ReturnType<typeof useLanguage>['t'] };

export function StackSection({ t = (key) => dictionary.en[key] }: StackSectionProps) {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="mt-10">
      <h2 id="stack-heading" className="mb-6 text-2xl font-semibold leading-tight">{t('stack')}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {getStackByDomain(stack).map(({ domain, items }) => (
          <Card key={domain}>
            <h3 className="mb-4 text-lg font-semibold leading-tight">{domains[domain] ? t(domains[domain]) : domain}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map(({ name, note }) => (
                <li key={name}>
                  <Badge>
                    <span lang="en">{name}</span>
                    {note && <span lang="en" className="ml-2 text-foreground">{note}</span>}
                  </Badge>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
