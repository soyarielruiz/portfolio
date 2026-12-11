import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { LanguageToggle } from '@/features/header/LanguageToggle';
import { useLanguage } from '@/shared/hooks/useLanguage';

afterEach(cleanup);

function LanguageToggleWithState() {
  const { lang, setLang, t } = useLanguage();
  return <LanguageToggle lang={lang} setLang={setLang} t={t} />;
}

it('switches the active language between EN and ES', () => {
  render(<LanguageToggleWithState />);

  expect(screen.getByRole('button', { name: 'EN' }).getAttribute('aria-pressed')).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'ES' }));
  expect(screen.getByRole('button', { name: 'ES' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button', { name: 'EN' }).getAttribute('aria-pressed')).toBe('false');
});
