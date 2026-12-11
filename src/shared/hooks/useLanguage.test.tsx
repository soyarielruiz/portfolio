import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useLanguage } from '@/shared/hooks/useLanguage';

vi.mock('@/data/i18n', () => ({
  dictionary: {
    en: { 'hero.title': 'English test value', contact: 'English contact' },
    es: { 'hero.title': 'Spanish test value', contact: 'Spanish contact' },
  },
}));

afterEach(cleanup);

describe('useLanguage', () => {
  it('starts in English and translates keys in the active language', () => {
    const { result } = renderHook(() => useLanguage());

    expect(result.current.lang).toBe('en');
    expect(result.current.t('hero.title')).toBe('English test value');
    expect(result.current.t('contact')).toBe('English contact');

    act(() => result.current.setLang('es'));
    expect(result.current.lang).toBe('es');
    expect(result.current.t('hero.title')).toBe('Spanish test value');
    expect(result.current.t('contact')).toBe('Spanish contact');

    act(() => result.current.setLang('en'));
    expect(result.current.t('hero.title')).toBe('English test value');
  });
});
