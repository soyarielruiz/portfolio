import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { App } from '@/App';
import { getCvPath } from '@/data/utils';

afterEach(cleanup);

it('renders the name, tagline and three hero CTAs', () => {
  render(<App />);

  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1, name: 'Ariel Alejandro Ruiz' })).toBeTruthy();
  expect(main.getByText('10+ years building high-traffic distributed systems on AWS.')).toBeTruthy();
  for (const name of ['Download CV', 'GitHub', 'LinkedIn']) {
    const link = main.getByRole('link', { name });
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  }
  expect(main.getByRole('link', { name: 'GitHub' }).getAttribute('href')).toBe('https://github.com/soyarielruiz');
  expect(main.getByRole('link', { name: 'LinkedIn' }).getAttribute('href')).toBe('https://linkedin.com/in/ariel-ruiz');
});

it('updates the hero CV href with the active toggle and language', () => {
  render(<App />);

  const main = within(screen.getByRole('main'));
  expect(main.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('all', 'en'));
  fireEvent.click(screen.getByRole('button', { name: 'Platform' }));
  expect(main.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform', 'en'));
  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));
  expect(main.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic', 'en'));
  fireEvent.click(screen.getByRole('button', { name: 'ES' }));
  expect(main.getByRole('link', { name: 'Descargar CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic', 'es'));
  expect(main.getByText('+10 años construyendo sistemas distribuidos de alto tráfico en AWS.')).toBeTruthy();
});
