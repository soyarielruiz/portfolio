import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { experiences } from '@/data/experience';
import { dictionary } from '@/data/i18n';
import { ExperienceCard } from '@/features/experience/ExperienceCard';

afterEach(cleanup);

it.each(['en', 'es'] as const)('shows and toggles narrative for experiences with details in %s', (lang) => {
  const experience = experiences.find(({ id }) => id === 'toolbox');
  if (!experience) throw new Error('Expected Toolbox experience');
  render(<ExperienceCard experience={experience} lang={lang} t={(key) => dictionary[lang][key]} />);

  const button = screen.getByRole('button', { name: lang === 'en' ? 'Read more' : 'Ver más' });
  expect(button.getAttribute('aria-expanded')).toBe('false');
  expect(screen.queryByRole('heading', { name: lang === 'en' ? 'Context' : 'Contexto' })).toBeNull();
  fireEvent.click(button);
  expect(button.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByText(/Recurring payments engine|Motor de pagos recurrentes/)).toBeTruthy();
  for (const label of lang === 'en'
    ? ['Context', 'Problem', 'Solution', 'Learning']
    : ['Contexto', 'Problema', 'Solución', 'Aprendizaje']) {
    expect(screen.getByRole('heading', { name: label })).toBeTruthy();
  }
  fireEvent.click(screen.getByRole('button', { name: lang === 'en' ? 'Show less' : 'Ver menos' }));
  expect(screen.queryByRole('heading', { name: lang === 'en' ? 'Context' : 'Contexto' })).toBeNull();
});

it('does not show a narrative button for an experience without details', () => {
  const experience = experiences.find(({ id }) => id === 'alkemy');
  if (!experience) throw new Error('Expected Alkemy experience');
  render(<ExperienceCard experience={experience} lang="en" t={(key) => dictionary.en[key]} />);
  expect(screen.queryByRole('button', { name: 'Read more' })).toBeNull();
});

it('provides complete narratives only for the four specified experiences', () => {
  const withNarrative = experiences.filter(({ context, problem, solution, learning }) =>
    context || problem || solution || learning,
  );
  expect(withNarrative.map(({ id }) => id).sort()).toEqual(['eventbrite', 'fravega-tech', 'mercado-libre', 'toolbox']);
  for (const experience of withNarrative) {
    for (const field of [experience.context, experience.problem, experience.solution, experience.learning]) {
      expect(field?.en).toBeTruthy();
      expect(field?.es).toBeTruthy();
    }
  }
});
