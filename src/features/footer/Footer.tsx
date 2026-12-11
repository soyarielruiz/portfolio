import { dictionary } from '@/data/i18n';
import type { useLanguage } from '@/shared/hooks/useLanguage';

type FooterProps = { t?: ReturnType<typeof useLanguage>['t'] };

export function Footer({ t = (key) => dictionary.en[key] }: FooterProps) {
  const linkClass = 'inline-flex min-h-11 items-center text-accent underline hover:text-accent-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';
  return (
    <footer className="mt-10 border-t border-border px-4 py-8 text-center text-sm text-foreground-muted">
      <p>{t('footer.copyright')}</p>
      <nav aria-label={t('contact')} className="flex flex-wrap justify-center gap-4">
        <a className={linkClass} href="mailto:soyarielruiz@gmail.com">{t('footer.links.email')}</a>
        <a className={linkClass} href="https://linkedin.com/in/ariel-ruiz">{t('footer.links.linkedin')}</a>
        <a className={linkClass} href="https://github.com/soyarielruiz">{t('footer.links.github')}</a>
      </nav>
      <p>{t('footer.builtWith')}</p>
    </footer>
  );
}
