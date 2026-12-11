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
