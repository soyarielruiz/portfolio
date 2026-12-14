import { BriefcaseBusiness, Code2, Download } from 'lucide-react';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type HeaderProps = Pick<ReturnType<typeof useLanguage>, 't'> & {
  cvPath: string;
  isVisible: boolean;
};

export function Header({ cvPath, isVisible, t }: HeaderProps) {
  return (
    <header hidden={!isVisible} className="fixed inset-x-0 top-0 z-50 border-b border-border bg-[var(--bg-card)] backdrop-blur-md">
      <div className="mx-auto flex min-h-16 w-full max-w-[960px] items-center justify-between gap-4 px-6">
        <p className="min-w-0 truncate text-lg font-semibold leading-[1.2] text-foreground">{t('hero.title')}</p>
        <div className="flex shrink-0 items-center gap-2">
          <a href={cvPath} download aria-label={t('download.cv')} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <Download aria-hidden="true" size={18} />
          </a>
          <a href="https://github.com/soyarielruiz" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <Code2 aria-hidden="true" size={18} />
          </a>
          <a href="https://linkedin.com/in/ariel-ruiz" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <BriefcaseBusiness aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
