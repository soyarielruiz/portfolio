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
