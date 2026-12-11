import { stack } from '@/data/stack';
import { getStackByDomain } from '@/data/utils';
import Badge from '@/shared/ui/Badge';
import Card from '@/shared/ui/Card';

export function StackSection() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="mt-10">
      <h2 id="stack-heading" className="mb-6 text-2xl font-semibold leading-tight">Stack</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {getStackByDomain(stack).map(({ domain, items }) => (
          <Card key={domain}>
            <h3 className="mb-4 text-lg font-semibold leading-tight">{domain}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map(({ name, note }) => (
                <li key={name}>
                  <Badge>
                    {name}
                    {note && <span className="ml-2 text-foreground">{note}</span>}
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
