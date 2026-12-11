import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { dictionary } from '@/data/i18n';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import type { TranslationKey } from '@/data/i18n';

afterEach(cleanup);

it('shows and hides the decision detail when its button is clicked', () => {
  const project = projects[0];
  render(<ProjectCard project={project} lang="en" t={(key: TranslationKey) => dictionary.en[key]} />);

  const decision = screen.getByRole('button', { name: project.decisions[0].title.en });
  expect(decision.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByText(project.decisions[0].detail.en)).toBeNull();
  fireEvent.click(decision);
  expect(decision.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByText(project.decisions[0].detail.en)).toBeTruthy();
  fireEvent.click(decision);
  expect(screen.queryByText(project.decisions[0].detail.en)).toBeNull();
});

it.each(['en', 'es'] as const)('shows a numeric metric in every expanded decision in %s', (lang) => {
  for (const project of projects) {
    const { unmount } = render(<ProjectCard project={project} lang={lang} t={(key: TranslationKey) => dictionary[lang][key]} />);
    for (const decision of project.decisions) {
      fireEvent.click(screen.getByRole('button', { name: decision.title[lang] }));
      expect(screen.getByText(decision.detail[lang]).textContent).toMatch(/\d/);
    }
    unmount();
  }
});
