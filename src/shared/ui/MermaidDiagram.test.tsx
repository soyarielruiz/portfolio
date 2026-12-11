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
  expect(screen.getByText('Input')).toBeTruthy();
  expect(screen.getByText('Output')).toBeTruthy();
});

it('renders the public Mermaid diagram source through its path', async () => {
  const chart = readFileSync('public/diagrams/eventbrite-comms-tracking.mmd', 'utf8');
  vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockResolvedValue(new Response(chart)));
  render(<MermaidDiagram path="/diagrams/eventbrite-comms-tracking.mmd" title="Event tracking" />);

  await waitFor(() => {
    expect(screen.getByRole('img', { name: 'Event tracking' })).toBeTruthy();
  });
  expect(screen.getByText('OpenSearch')).toBeTruthy();
});
