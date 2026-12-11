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
      <Header cvPath={cvPath} {...language} />
      <button onClick={() => setActiveToggle('ai-agentic')}>AI/Agentic</button>
    </>
  );
}

it('renders name, title, language toggle, and download button', () => {
  render(<HeaderWithState />);

  expect(screen.getByText('Ariel Alejandro Ruiz')).toBeTruthy();
  expect(screen.getByText('Senior Backend & Platform Engineer')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'EN' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'ES' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Download CV' }).hasAttribute('download')).toBe(true);
});

it('changes the Download CV href when activeToggle changes', () => {
  render(<HeaderWithState />);

  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform', 'en'));
  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));
  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic', 'en'));
});
