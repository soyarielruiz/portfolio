import { LanguageToggle } from '@/features/header/LanguageToggle';
import { Reveal } from '@/shared/ui/Reveal';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import './Hero.css';

type HeroProps = Pick<ReturnType<typeof useLanguage>, 'lang' | 'setLang' | 't'> & {
  cvPath: string;
};

export function Hero({ cvPath, lang, setLang, t }: HeroProps) {
  const secondaryLink = 'inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-200 ease-out hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none';

  return (
    <section aria-labelledby="hero-heading" className="hero-surface py-12 md:py-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[13px] text-foreground-muted">{t('hero.eyebrow')}</p>
        <LanguageToggle lang={lang} setLang={setLang} t={t} />
      </div>
      <h1 id="hero-heading" className="mt-8 break-words text-[clamp(2rem,6vw,4rem)] font-semibold leading-[1.2] text-foreground">
        {t('hero.title')}
      </h1>
      <p className="mt-3 text-lg leading-[1.2] text-foreground-muted md:text-xl">{t('hero.subtitle')}</p>
      <p className="mt-6 max-w-2xl text-[17px] leading-[1.65] text-foreground">{t('hero.tagline')}</p>
      <Reveal className="mt-8">
        <div className="flex flex-wrap gap-3">
          <a href={cvPath} download target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-200 ease-out hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none">
            {t('download.cv')}
          </a>
          <a href="https://github.com/soyarielruiz" target="_blank" rel="noopener noreferrer" className={secondaryLink}>
            {t('hero.cta.github')}
          </a>
          <a href="https://linkedin.com/in/ariel-ruiz" target="_blank" rel="noopener noreferrer" className={secondaryLink}>
            {t('hero.cta.linkedin')}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
