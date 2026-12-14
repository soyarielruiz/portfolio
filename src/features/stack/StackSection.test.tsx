import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { StackSection } from '@/features/stack/StackSection';

afterEach(cleanup);

it('renders all ten domain groups with their correct names', () => {
  render(<StackSection />);

  for (const domain of [
    'Languages',
    'Backend',
    'Data',
    'Infra & Cloud',
    'Observability',
    'Frontend',
    'Messaging & Async',
    'AI Engineering',
    'Testing',
    'Product & Experimentation',
  ]) {
    expect(screen.getByRole('heading', { name: domain })).toBeTruthy();
  }
});

it.each([
  ['en', '15M events/day', 'REST-based internal messaging'],
  ['es', '15M eventos/día', 'mensajería interna REST-based'],
] as const)('stack pill renders name and note separated in %s', (lang, searchNote, fenixNote) => {
  render(<StackSection lang={lang} />);

  expect(screen.getByText('OpenSearch / Elasticsearch').closest('li')?.textContent)
    .toBe(`OpenSearch / Elasticsearch — ${searchNote}`);
  expect(screen.getByText('Fenix').closest('li')?.textContent)
    .toBe(`Fenix — ${fenixNote}`);
});

it.each([
  ['en', 'Product metrics', 'Data-informed decisions'],
  ['es', 'Product metrics — Métricas de producto', 'Data-informed decisions — Decisiones basadas en datos'],
] as const)('renders product item capitalization in %s', (lang, metrics, decisions) => {
  render(<StackSection lang={lang} />);

  expect(screen.getByText('Product metrics').closest('li')?.textContent).toBe(metrics);
  expect(screen.getByText('Data-informed decisions').closest('li')?.textContent).toBe(decisions);
});
