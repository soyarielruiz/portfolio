import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { dictionary } from '@/data/i18n';
import { Principles } from '@/features/principles/Principles';

afterEach(cleanup);

it.each([
  ['en', 'How I work', ['Design before code', 'Understand the business first', 'Measure before touching'], ['Eventbrite', 'Frávega', 'Mercado Libre']],
  ['es', 'Cómo trabajo', ['Diseño antes del código', 'Entender el negocio primero', 'Medir antes de tocar'], ['Eventbrite', 'Frávega', 'Mercado Libre']],
] as const)('renders three principles with examples and metrics in %s', (lang, title, titles, companies) => {
  render(<Principles lang={lang} t={(key) => dictionary[lang][key]} />);
  const section = screen.getByRole('region', { name: title });
  const articles = within(section).getAllByRole('article');
  expect(articles).toHaveLength(3);
  for (let index = 0; index < titles.length; index += 1) {
    expect(within(articles[index]).getByRole('heading', { name: titles[index] })).toBeTruthy();
    expect(within(articles[index]).getByText(new RegExp(companies[index]))).toBeTruthy();
    expect(articles[index].textContent).toMatch(/\d/);
  }
  expect(within(articles[2]).getByText(/Every feature must be measurable|Todo feature debe poder medirse/)).toBeTruthy();
});
