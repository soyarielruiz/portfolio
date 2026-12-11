import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { ProjectsSection } from '@/features/projects/ProjectsSection';

afterEach(cleanup);

it('renders three featured projects with metrics visible', () => {
  render(<ProjectsSection />);

  expect(screen.getByRole('heading', { name: 'Serverless Analytics Platform' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'AI-Assisted Engineering Platform' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Async Payment Integrations' })).toBeTruthy();
  expect(screen.getByText('15M')).toBeTruthy();
  expect(screen.getByText('0 → 4')).toBeTruthy();
});

it('expands a decision detail when selected', () => {
  render(<ProjectsSection />);

  fireEvent.click(screen.getByRole('button', { name: 'Async fan-out via SQS' }));
  expect(screen.getByText('Decoupled ingestion from processing via SQS, sustaining 15M newsletter events/day with retry semantics.')).toBeTruthy();
});
