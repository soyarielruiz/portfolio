import { dictionary } from '@/data/i18n';
import ToggleButton from '@/shared/ui/ToggleButton';
import type { Language } from '@/data/types';
import type { Dispatch, SetStateAction } from 'react';

type LanguageToggleProps = {
  lang: Language;
  setLang: Dispatch<SetStateAction<Language>>;
};

export function LanguageToggle({ lang, setLang }: LanguageToggleProps) {
  return (
    <div className="flex gap-2">
      {(['en', 'es'] as const).map((language) => (
        <ToggleButton
          key={language}
          isActive={lang === language}
          onClick={() => setLang(language)}
          lang={language}
        >
          {dictionary[lang][`language.${language}`]}
        </ToggleButton>
      ))}
    </div>
  );
}
