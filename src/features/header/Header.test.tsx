import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { getCvPath } from '@/data/utils';
import { Header } from '@/features/header/Header';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import { useLanguage } from '@/shared/hooks/useLanguage';

afterEach(cleanup);

function HeaderWithState() {
  const language = useLanguage();
  const { cvPath, setActiveToggle } = useActiveToggle(language.lang);

  return (
    <>
      <Header cvPath={cvPath} isVisible t={language.t} />
      <button onClick={() => setActiveToggle('ai-agentic')}>AI/Agentic</button>
    </>
  );
}

it('renders the compact profile header links', () => {
  render(<HeaderWithState />);

  expect(screen.getByText('Ariel Alejandro Ruiz')).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Download CV' }).hasAttribute('download')).toBe(true);
  expect(screen.getByRole('link', { name: 'GitHub' }).getAttribute('href')).toBe('https://github.com/soyarielruiz');
  expect(screen.getByRole('link', { name: 'LinkedIn' }).getAttribute('href')).toBe('https://linkedin.com/in/ariel-ruiz');
});

it('changes the Download CV href when activeToggle changes', () => {
  render(<HeaderWithState />);

  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform', 'en'));
  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));
  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic', 'en'));
});
