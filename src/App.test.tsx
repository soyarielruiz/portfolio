import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { App } from '@/App';
import { experiences } from '@/data/experience';
import { getCvPath } from '@/data/utils';

afterEach(cleanup);

it('updates the timeline and CV together when a domain is selected', () => {
  render(<App />);
  const header = within(screen.getByRole('banner'));

  for (const experience of experiences) {
    expect(screen.getByRole('heading', { name: experience.company.en })).toBeTruthy();
  }
  expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true');
  expect(header.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('all', 'en'));

  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));

  expect(screen.getByRole('heading', { name: 'Frávega Tech' })).toBeTruthy();
  expect(screen.queryByRole('heading', { name: 'Toolbox' })).toBeNull();
  expect(header.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('ai-agentic', 'en'));
  expect(screen.getByRole('button', { name: 'AI/Agentic' }).getAttribute('aria-pressed')).toBe('true');

  fireEvent.click(screen.getByRole('button', { name: 'All' }));

  for (const experience of experiences) {
    expect(screen.getByRole('heading', { name: experience.company.en })).toBeTruthy();
  }
  expect(screen.getByRole('button', { name: 'All' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button', { name: 'AI/Agentic' }).getAttribute('aria-pressed')).toBe('false');
  expect(header.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('all', 'en'));
});

it('language toggle changes UI labels from EN to ES', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'ES' }));

  const main = within(screen.getByRole('main'));
  expect(main.getByRole('button', { name: 'ES' }).getAttribute('aria-pressed')).toBe('true');
  expect(main.getByRole('link', { name: 'Descargar CV' })).toBeTruthy();
  expect(main.getByText('Ingeniero Senior Backend & Plataforma')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'IA/Agéntico' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Plataforma' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Producto/Ecommerce' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Liderazgo' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Todos' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('heading', { name: 'Experiencia' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Cómo trabajo' })).toBeTruthy();
  expect(screen.getAllByText('Contribuciones clave').length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: 'Lenguajes' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Datos' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Proyectos' })).toBeTruthy();
  expect(screen.getAllByRole('heading', { name: 'Decisiones' }).length).toBeGreaterThan(0);
  expect(screen.getByRole('heading', { name: 'Contacto' })).toBeTruthy();
  expect(screen.getByLabelText('Nombre')).toBeTruthy();
  expect(screen.getByLabelText('Mensaje')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Enviar mensaje' })).toBeTruthy();
  expect(screen.getByText('© 2026 Ariel Ruiz. Todos los derechos reservados.')).toBeTruthy();
  expect(screen.getByRole('link', { name: /O escribime directo/ })).toBeTruthy();
});

it('places principles between experience and stack and localizes expanded narratives', () => {
  render(<App />);
  const experience = screen.getByRole('region', { name: 'Experience' });
  const principles = screen.getByRole('region', { name: 'How I work' });
  const stack = screen.getByRole('region', { name: 'Stack' });
  expect(experience.compareDocumentPosition(principles) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(principles.compareDocumentPosition(stack) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  fireEvent.click(within(experience).getAllByRole('button', { name: 'Read more' })[0]);
  fireEvent.click(screen.getByRole('button', { name: 'ES' }));
  expect(within(experience).getByRole('heading', { name: 'Contexto' })).toBeTruthy();
  expect(within(experience).getByRole('button', { name: 'Ver menos' })).toBeTruthy();
});
