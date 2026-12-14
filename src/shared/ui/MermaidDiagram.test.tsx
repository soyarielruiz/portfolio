import { readFileSync } from 'node:fs';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { MermaidDiagram } from '@/shared/ui/MermaidDiagram';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('renders without crashing given valid Mermaid source', async () => {
  render(<MermaidDiagram chart="flowchart TD\n  A[Input] --> B[Output]" title="Test diagram" />);

  await waitFor(() => {
    expect(screen.getByRole('img', { name: 'Test diagram' })).toBeTruthy();
  });
  expect(screen.getAllByText('Input').length).toBeGreaterThan(0);
  expect(screen.getAllByText('Output').length).toBeGreaterThan(0);
});

it('renders the public Mermaid diagram source through its path', async () => {
  const chart = readFileSync('public/diagrams/eventbrite-comms-tracking.mmd', 'utf8');
  vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockResolvedValue(new Response(chart)));
  render(<MermaidDiagram path="/diagrams/eventbrite-comms-tracking.mmd" title="Event tracking" />);

  await waitFor(() => {
    expect(screen.getByRole('img', { name: 'Event tracking' })).toBeTruthy();
  });
  expect(screen.getAllByText('OpenSearch').length).toBeGreaterThan(0);
});

it('shows the localized loading error when the diagram cannot be fetched', async () => {
  vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockResolvedValue(new Response('', { status: 404 })));
  render(<MermaidDiagram path="/missing.mmd" title="Test" loadError="No se pudo cargar el diagrama." />);
  expect((await screen.findByRole('alert')).textContent).toBe('No se pudo cargar el diagrama.');
});

it('shows the localized rendering error when the diagram is invalid', async () => {
  render(<MermaidDiagram chart="invalid" title="Test" renderError="El diagrama no se pudo renderizar." />);
  expect((await screen.findByRole('alert')).textContent).toBe('El diagrama no se pudo renderizar.');
});

it('waits for the mobile architecture toggle before loading the diagram', async () => {
  vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  const fetchDiagram = vi.fn<typeof fetch>().mockResolvedValue(
    new Response('flowchart TD\n  A[Input] --> B[Output]'),
  );
  vi.stubGlobal('fetch', fetchDiagram);
  render(<MermaidDiagram path="/diagram.mmd" title="Test diagram" />);
  expect(fetchDiagram).not.toHaveBeenCalled();
  screen.getByRole('button', { name: 'View architecture' }).click();
  await waitFor(() => expect(fetchDiagram).toHaveBeenCalledTimes(1));
  expect(await screen.findByRole('list', { name: 'Test diagram' })).toBeTruthy();
});
