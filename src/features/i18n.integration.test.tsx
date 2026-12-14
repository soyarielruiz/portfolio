import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { App } from '@/App';

afterEach(cleanup);

it('updates experience, projects, stack, metrics and CV when language and domain change', () => {
  render(<App />);
  const header = within(screen.getByRole('banner'));
  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));
  expect(header.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(`${import.meta.env.BASE_URL}Ariel_Ruiz_Resume_SE.pdf`);
  fireEvent.click(screen.getByRole('button', { name: 'ES' }));
  expect(header.getByRole('link', { name: 'Descargar CV' }).getAttribute('href')).toBe(`${import.meta.env.BASE_URL}Ariel_Ruiz_CV_BE_ES.pdf`);
  expect(screen.getByText('Reduje incidentes en producción de 1-2/día a 1-2/mes')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Plataforma de Analítica Serverless' })).toBeTruthy();
  expect(screen.getByText('1 → 4 ingenieros')).toBeTruthy();
  expect(screen.getByText('Eventos/día')).toBeTruthy();
  expect(screen.getByText('25 puntos → <1 semana')).toBeTruthy();
  expect(screen.getByText('1-2/día → 1-2/mes')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Producto & Experimentación' })).toBeTruthy();
  expect(screen.getByText('— 15M eventos/día')).toBeTruthy();
  const decisions = screen.getByRole('region', { name: 'Plataforma de Analítica Serverless: Decisiones' });
  fireEvent.click(within(decisions).getByRole('button', { name: 'Fan-out asíncrono vía SQS' }));
  expect(within(decisions).getByText('Desacoplé ingesta de procesamiento vía SQS, sosteniendo 15M de eventos de newsletter/día con semántica de retry.')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'EN' }));
  expect(header.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(`${import.meta.env.BASE_URL}Ariel_Ruiz_Resume_SE.pdf`);
  expect(screen.getByRole('button', { name: 'Async fan-out via SQS' }).getAttribute('aria-expanded')).toBe('true');
});
