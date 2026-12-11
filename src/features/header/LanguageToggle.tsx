import ToggleButton from '@/shared/ui/ToggleButton';
import type { Language } from '@/data/types';
import type { useLanguage } from '@/shared/hooks/useLanguage';
import type { Dispatch, SetStateAction } from 'react';

type LanguageToggleProps = {
  lang: Language;
  setLang: Dispatch<SetStateAction<Language>>;
  t: ReturnType<typeof useLanguage>['t'];
};

export function LanguageToggle({ lang, setLang, t }: LanguageToggleProps) {
  return (
    <div className="flex gap-2">
      {(['en', 'es'] as const).map((language) => (
        <ToggleButton
          key={language}
          isActive={lang === language}
          onClick={() => setLang(language)}
          lang={language}
        >
          {t(`language.${language}`)}
        </ToggleButton>
      ))}
    </div>
  );
}
