import type { useLanguage } from '@/shared/hooks/useLanguage';
import './Hero.css';

type HeroProps = Pick<ReturnType<typeof useLanguage>, 't'> & {
  cvPath: string;
};

export function Hero({ cvPath, t }: HeroProps) {
  const secondaryLink = 'inline-flex min-h-11 items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-background-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none';

  return (
    <section aria-labelledby="hero-heading" className="hero-enter py-12 sm:py-16 lg:py-20">
      <p className="font-mono text-sm text-foreground-muted">{t('hero.eyebrow')}</p>
      <h1 id="hero-heading" className="mt-4 text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
        {t('hero.title')}
      </h1>
      <p className="mt-2 text-lg text-foreground-muted sm:text-xl">{t('hero.subtitle')}</p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground">{t('hero.tagline')}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={cvPath} download target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-black transition-colors duration-150 ease-out hover:bg-accent-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none">
          {t('download.cv')}
        </a>
        <a href="https://github.com/soyarielruiz" target="_blank" rel="noopener noreferrer" className={secondaryLink}>
          {t('hero.cta.github')}
        </a>
        <a href="https://linkedin.com/in/ariel-ruiz" target="_blank" rel="noopener noreferrer" className={secondaryLink}>
          {t('hero.cta.linkedin')}
        </a>
      </div>
    </section>
  );
}
