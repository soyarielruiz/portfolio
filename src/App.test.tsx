import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { App } from '@/App';
import { experiences } from '@/data/experience';
import { getCvPath } from '@/data/utils';

afterEach(cleanup);

it('updates the timeline and CV together when a domain is selected', () => {
  render(<App />);

  for (const experience of experiences) {
    expect(screen.getByRole('heading', { name: experience.company })).toBeTruthy();
  }
  expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform'));

  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));

  expect(screen.getByRole('heading', { name: 'Frávega Tech' })).toBeTruthy();
  expect(screen.queryByRole('heading', { name: 'Toolbox' })).toBeNull();
  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic'));
  expect(screen.getByRole('button', { name: 'AI/Agentic' }).getAttribute('aria-pressed')).toBe('true');

  fireEvent.click(screen.getByRole('button', { name: 'All' }));

  for (const experience of experiences) {
    expect(screen.getByRole('heading', { name: experience.company })).toBeTruthy();
  }
  expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button', { name: 'AI/Agentic' }).getAttribute('aria-pressed')).toBe('false');
  expect(screen.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform'));
});

it('updates visible labels when the language changes', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'ES' }));

  const header = screen.getByRole('banner');
  expect(within(header).getByRole('button', { name: 'ES' }).getAttribute('aria-pressed')).toBe('true');
  expect(within(header).getByRole('link', { name: 'TODO: copy pending' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'AI/Agentic - TODO: copy pending' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Todos' }).getAttribute('aria-pressed')).toBe('true');
});
