import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { experiences } from '@/data/experience';
import { dictionary } from '@/data/i18n';
import { ExperienceTimeline } from '@/features/experience/ExperienceTimeline';
import type { TranslationKey } from '@/data/i18n';

afterEach(cleanup);

it('shows only Frávega when AI/Agentic toggle is active', () => {
  const t = (key: TranslationKey) => dictionary.en[key];
  render(<ExperienceTimeline activeToggle="ai-agentic" lang="en" t={t} />);

  expect(screen.getByRole('heading', { name: 'Frávega Tech' })).toBeTruthy();
  for (const experience of experiences.filter(({ id }) => id !== 'fravega-tech')) {
    expect(screen.queryByRole('heading', { name: experience.company.en })).toBeNull();
  }
  expect(screen.getByText('Feb 2025 – Sep 2026')).toBeTruthy();
  expect(screen.getByText(experiences[0].highlights[0].en)).toBeTruthy();
});

it.each([
  ['en', 'Key contributions'],
  ['es', 'Contribuciones clave'],
] as const)('groups role highlights under the contributions label in %s', (lang, label) => {
  const t = (key: TranslationKey) => dictionary[lang][key];
  render(<ExperienceTimeline activeToggle="ai-agentic" lang={lang} t={t} />);

  const contributions = screen.getByRole('list', { name: label });
  for (const highlight of experiences[0].highlights) {
    expect(within(contributions).getByText(highlight[lang])).toBeTruthy();
  }
});
