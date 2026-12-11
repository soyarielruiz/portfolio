import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ContactForm } from '@/features/contact/ContactForm';

afterEach(cleanup);

it('shows a validation error when email is invalid', async () => {
  render(<ContactForm />);

  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'not-an-email' } });
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ariel' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello, this is a message.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Get in touch' }));

  expect(await screen.findByText("That email doesn't look right.")).toBeTruthy();
});

it('disables the submit button while submitting', async () => {
  let resolveSubmit: (() => void) | undefined;
  const onSubmit = vi.fn(() => new Promise<void>((resolve) => { resolveSubmit = resolve; }));
  render(<ContactForm onSubmit={onSubmit} />);

  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ariel@example.com' } });
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ariel' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello, this is a message.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Get in touch' }));

  expect(screen.getByRole('button', { name: 'Get in touch' }).hasAttribute('disabled')).toBe(true);
  resolveSubmit?.();
});
