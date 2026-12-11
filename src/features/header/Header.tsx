import { LanguageToggle } from '@/features/header/LanguageToggle';
import Button from '@/shared/ui/Button';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type HeaderProps = ReturnType<typeof useLanguage> & {
  cvPath: string;
};

export function Header({ cvPath, lang, setLang, t }: HeaderProps) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h1 className="text-3xl font-semibold leading-tight">{t('hero.title')}</h1>
          <p className="mt-2 text-base text-foreground-muted">{t('hero.subtitle')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageToggle lang={lang} setLang={setLang} />
          <Button href={cvPath} download>{t('download.cv')}</Button>
        </div>
      </div>
    </header>
  );
}
