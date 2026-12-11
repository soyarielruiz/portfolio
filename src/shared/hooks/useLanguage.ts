import { useState } from 'react';
import { dictionary } from '@/data/i18n';
import type { TranslationKey } from '@/data/i18n';
import type { Language } from '@/data/types';

export function useLanguage() {
  const [lang, setLang] = useState<Language>('en');

  function t(key: TranslationKey): string {
    return dictionary[lang][key];
  }

  return { lang, setLang, t };
}
