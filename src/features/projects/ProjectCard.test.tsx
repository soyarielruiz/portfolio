import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { dictionary } from '@/data/i18n';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import type { TranslationKey } from '@/data/i18n';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('loads the architecture only after its card enters the viewport', async () => {
  let callback: IntersectionObserverCallback | undefined;
  let target: Element | undefined;
  let options: IntersectionObserverInit | undefined;
  class Observer {
    constructor(cb: IntersectionObserverCallback, init?: IntersectionObserverInit) {
      callback = cb;
      options = init;
    }
    observe = (element: Element) => { target = element; };
    disconnect = vi.fn();
  }
  vi.stubGlobal('IntersectionObserver', Observer);
  const fetchDiagram = vi.fn<typeof fetch>().mockResolvedValue(
    new Response('flowchart TD\n  A[Input] --> B[Output]'),
  );
  vi.stubGlobal('fetch', fetchDiagram);
  const project = projects.find((item) => item.diagram);
  if (!project) throw new Error('Expected a project with an architecture diagram');

  render(<ProjectCard project={project} lang="en" t={(key: TranslationKey) => dictionary.en[key]} />);
  expect(fetchDiagram).not.toHaveBeenCalled();
  expect(options?.threshold).toBe(0.1);
  if (!target || !callback) throw new Error('Expected the project card to be observed');
  act(() => callback?.([{ target, isIntersecting: true, intersectionRatio: 0.1 } as IntersectionObserverEntry], {} as IntersectionObserver));
  await waitFor(() => expect(fetchDiagram).toHaveBeenCalledTimes(1));
});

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
