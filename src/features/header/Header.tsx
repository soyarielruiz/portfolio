import { LanguageToggle } from '@/features/header/LanguageToggle';
import Button from '@/shared/ui/Button';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type HeaderProps = ReturnType<typeof useLanguage> & {
  cvPath: string;
};

export function Header({ cvPath, lang, setLang, t }: HeaderProps) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-8">
        <div>
          <h1 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">{t('hero.title')}</h1>
          <p className="mt-1 text-sm text-foreground-muted">{t('hero.subtitle')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LanguageToggle lang={lang} setLang={setLang} t={t} />
          <Button
            href={cvPath}
            download
            className="!rounded-md !bg-accent !font-medium !text-black hover:!bg-accent-muted"
          >
            {t('download.cv')}
          </Button>
        </div>
      </div>
    </header>
  );
}
