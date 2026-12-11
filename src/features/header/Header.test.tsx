import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { getCvPath } from '@/data/utils';
import { Header } from '@/features/header/Header';
import { useActiveToggle } from '@/shared/hooks/useActiveToggle';
import { useLanguage } from '@/shared/hooks/useLanguage';

afterEach(cleanup);

function HeaderWithState() {
  const { cvPath, setActiveToggle } = useActiveToggle();
  const language = useLanguage();

  return (
    <>
      <Header cvPath={cvPath} {...language} />
      <button onClick={() => setActiveToggle('ai-agentic')}>AI/Agentic</button>
    </>
  );
}

it('changes the Download CV href when activeToggle changes', () => {
  render(<HeaderWithState />);

  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform'));
  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));
  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic'));
});
