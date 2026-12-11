import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import ToggleButton from '@/shared/ui/ToggleButton';

afterEach(cleanup);

it('renders active state when isActive prop is true', () => {
  render(<ToggleButton isActive>Platform</ToggleButton>);

  expect(screen.getByRole('button', { name: 'Platform' }).getAttribute('aria-pressed')).toBe('true');
});
