import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { Footer } from '@/features/footer/Footer';

afterEach(cleanup);

it('Footer renders all links (Email, LinkedIn, GitHub)', () => {
  render(<Footer />);

  expect(screen.getByRole('link', { name: 'Email' }).getAttribute('href')).toBe('mailto:soyarielruiz@gmail.com');
  expect(screen.getByRole('link', { name: 'LinkedIn' }).getAttribute('href')).toBe('https://linkedin.com/in/ariel-ruiz');
  expect(screen.getByRole('link', { name: 'GitHub' }).getAttribute('href')).toBe('https://github.com/soyarielruiz');
});
