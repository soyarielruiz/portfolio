import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { dictionary } from '@/data/i18n';
import { ToggleBar } from '@/features/toggles/ToggleBar';
import type { TranslationKey } from '@/data/i18n';

afterEach(cleanup);

it("calls setActiveToggle with 'ai-agentic' when AI/Agentic is clicked", () => {
  const setActiveToggle = vi.fn();
  const t = (key: TranslationKey) => dictionary.en[key];
  render(<ToggleBar activeToggle="platform" setActiveToggle={setActiveToggle} t={t} />);

  fireEvent.click(screen.getByRole('button', { name: 'AI/Agentic' }));
  expect(setActiveToggle).toHaveBeenCalledWith('ai-agentic');
});

it('shows All first and selects it when clicked', () => {
  const setActiveToggle = vi.fn();
  const t = (key: TranslationKey) => dictionary.en[key];
  render(<ToggleBar activeToggle="platform" setActiveToggle={setActiveToggle} t={t} />);

  const all = screen.getByRole('button', { name: 'All' });
  expect(screen.getAllByRole('button')[0]).toBe(all);
  fireEvent.click(all);
  expect(setActiveToggle).toHaveBeenCalledWith('all');
});

it('marks only the active toggle as pressed', () => {
  const setActiveToggle = vi.fn();
  const t = (key: TranslationKey) => dictionary.en[key];
  const { rerender } = render(<ToggleBar activeToggle="platform" setActiveToggle={setActiveToggle} t={t} />);

  expect(screen.getByRole('button', { name: 'Platform' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('button', { name: 'AI/Agentic' }).getAttribute('aria-pressed')).toBe('false');

  rerender(<ToggleBar activeToggle="ai-agentic" setActiveToggle={setActiveToggle} t={t} />);
  expect(screen.getByRole('button', { name: 'Platform' }).getAttribute('aria-pressed')).toBe('false');
  expect(screen.getByRole('button', { name: 'AI/Agentic' }).getAttribute('aria-pressed')).toBe('true');
});
