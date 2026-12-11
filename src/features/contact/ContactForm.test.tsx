import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { dictionary } from '@/data/i18n';
import { ContactForm } from '@/features/contact/ContactForm';
import type { TranslationKey } from '@/data/i18n';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function fillFields(email = 'ariel@example.com') {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ariel' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: email } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello, this is a message.' } });
}

function fillForm(email = 'ariel@example.com') {
  fillFields(email);
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
}

it('ContactForm shows validation error when email is invalid', async () => {
  const fetchMock = vi.fn();
  vi.stubGlobal('fetch', fetchMock);
  render(<ContactForm />);
  fillForm('not-an-email');
  expect(await screen.findByText('Please enter a valid email address.')).toBeTruthy();
  expect(fetchMock).not.toHaveBeenCalled();
});

it('updates an existing validation error when the language changes', async () => {
  const en = (key: TranslationKey) => dictionary.en[key];
  const es = (key: TranslationKey) => dictionary.es[key];
  const { rerender } = render(<ContactForm lang="en" t={en} />);
  fillForm('not-an-email');
  expect(await screen.findByText('Please enter a valid email address.')).toBeTruthy();
  rerender(<ContactForm lang="es" t={es} />);
  expect(screen.getByText('Por favor, ingresá un email válido.')).toBeTruthy();
});

it('shows the approved Spanish error for a name shorter than two characters', async () => {
  render(<ContactForm lang="es" />);
  fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'A' } });
  fireEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
  expect(await screen.findByText('El nombre debe tener al menos 2 caracteres.')).toBeTruthy();
});

it('ContactForm POSTs to web3forms endpoint on valid submit and shows success', async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
  vi.stubGlobal('fetch', fetchMock);
  render(<ContactForm />);
  fillForm();
  expect(await screen.findByText('Message sent. I will get back to you soon.')).toBeTruthy();
  expect(fetchMock).toHaveBeenCalledWith('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      access_key: '0afa2e85-f3fc-420d-89d7-5bbf1c99249e',
      subject: 'Portfolio contact: Ariel',
      from_name: 'Ariel Ruiz Portfolio',
      name: 'Ariel',
      email: 'ariel@example.com',
      message: 'Hello, this is a message.',
    }),
  });
  expect((screen.getByLabelText('Name') as HTMLInputElement).value).toBe('');
});

it('hides the success message five seconds after submission', async () => {
  vi.useFakeTimers();
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  render(<ContactForm />);
  await act(async () => { fillForm(); });
  expect(screen.getByRole('status').textContent).toBe('Message sent. I will get back to you soon.');
  act(() => { vi.advanceTimersByTime(4999); });
  expect(screen.getByRole('status')).toBeTruthy();
  act(() => { vi.advanceTimersByTime(1); });
  expect(screen.queryByRole('status')).toBeNull();
});

it('restarts the success message duration after another submission', async () => {
  vi.useFakeTimers();
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }));
  render(<ContactForm />);
  act(() => { fillFields(); });
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Send message' })); });
  act(() => { vi.advanceTimersByTime(4000); });
  act(() => {
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Rosa' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'rosa@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'A different message.' } });
  });
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Send message' })); });
  expect(screen.getByRole('status')).toBeTruthy();
  act(() => { vi.advanceTimersByTime(1000); });
  expect(screen.getByRole('status')).toBeTruthy();
  act(() => { vi.advanceTimersByTime(4000); });
  expect(screen.queryByRole('status')).toBeNull();
});

it.each([
  ['en', 'Or email me directly: soyarielruiz@gmail.com'],
  ['es', 'O escribime directo: soyarielruiz@gmail.com'],
] as const)('renders the email fallback in %s', (lang, label) => {
  render(<ContactForm lang={lang} />);
  expect(screen.getByRole('link', { name: label }).getAttribute('href')).toBe('mailto:soyarielruiz@gmail.com');
});

it.each([
  ['non-200 response', () => Promise.resolve({ ok: false })],
  ['network error', () => Promise.reject(new Error('Network error'))],
  ['rejected submission', () => Promise.resolve({ ok: true, json: async () => ({ success: false }) })],
])('ContactForm shows error on %s and permits retry', async (_case, response) => {
  vi.stubGlobal('fetch', vi.fn(response));
  render(<ContactForm />);
  fillForm();
  expect(await screen.findByText('Something went wrong. Please email me directly.')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Send message' }).hasAttribute('disabled')).toBe(false);
  expect(screen.getByRole('link', { name: /Or email me directly/ }).getAttribute('href')).toBe('mailto:soyarielruiz@gmail.com');
});

it('ContactForm disables submit button while pending', async () => {
  let resolveResponse: (value: { ok: boolean; json: () => Promise<{ success: boolean }> }) => void = () => {};
  vi.stubGlobal('fetch', vi.fn(() => new Promise((resolve) => { resolveResponse = resolve; })));
  render(<ContactForm />);
  fillForm();
  const button = await screen.findByRole('button', { name: 'Sending...' });
  expect(button.hasAttribute('disabled')).toBe(true);
  await act(async () => resolveResponse({ ok: true, json: async () => ({ success: true }) }));
  await waitFor(() => expect(screen.getByRole('button', { name: 'Send message' }).hasAttribute('disabled')).toBe(false));
});
