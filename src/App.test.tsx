import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '@/App';
import { experiences } from '@/data/experience';
import { getCvPath } from '@/data/utils';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('updates the timeline and CV together when a domain is selected', () => {
  render(<App />);
  const header = within(screen.getByRole('banner'));

  for (const experience of experiences.filter((item) => item.tags.includes('platform'))) {
    expect(screen.getByRole('heading', { name: experience.company.en })).toBeTruthy();
  }
  expect(screen.getByRole('button', { name: 'Platform' }).getAttribute('aria-pressed')).toBe('true');
  expect(header.getByRole('link', { name: 'Download CV' }).getAttribute('href')).toBe(getCvPath('platform', 'en'));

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

it('language toggle changes UI labels from EN to ES', async () => {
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
  expect(screen.getByRole('button', { name: 'Plataforma' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('heading', { name: 'Experiencia' })).toBeTruthy();
  expect(await screen.findByRole('heading', { name: 'Cómo trabajo' })).toBeTruthy();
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

it('places principles between experience and stack and localizes expanded narratives', async () => {
  render(<App />);
  const experience = screen.getByRole('region', { name: 'Experience' });
  const principles = await screen.findByRole('region', { name: 'How I work' });
  const stack = screen.getByRole('region', { name: 'Stack' });
  expect(experience.compareDocumentPosition(principles) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(principles.compareDocumentPosition(stack) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  fireEvent.click(within(experience).getAllByRole('button', { name: 'Read more' })[0]);
  fireEvent.click(screen.getByRole('button', { name: 'ES' }));
  expect(within(experience).getByRole('heading', { name: 'Contexto' })).toBeTruthy();
  expect(within(experience).getByRole('button', { name: 'Ver menos' })).toBeTruthy();
});

it('loads principles only after ten percent of its placeholder enters the viewport', async () => {
  let callback: IntersectionObserverCallback | undefined;
  let target: Element | undefined;
  const disconnect = vi.fn();
  class Observer {
    constructor(private cb: IntersectionObserverCallback, private options?: IntersectionObserverInit) {}
    observe = (element: Element) => {
      if (this.options?.threshold === 0.1 && element.getAttribute('aria-busy') === 'true') {
        callback = this.cb;
        target = element;
      }
    };
    disconnect = disconnect;
  }
  vi.stubGlobal('IntersectionObserver', Observer);

  render(<App />);
  expect(screen.queryByRole('heading', { name: 'How I work' })).toBeNull();
  if (!target || !callback) throw new Error('Expected the principles placeholder to be observed');
  const entry = { target, isIntersecting: true, intersectionRatio: 0.05 } as IntersectionObserverEntry;
  act(() => callback?.([entry], {} as IntersectionObserver));
  expect(screen.queryByRole('heading', { name: 'How I work' })).toBeNull();
  act(() => callback?.([{ ...entry, intersectionRatio: 0.1 }], {} as IntersectionObserver));
  expect(await screen.findByRole('heading', { name: 'How I work' })).toBeTruthy();
  expect(disconnect).toHaveBeenCalled();
});
