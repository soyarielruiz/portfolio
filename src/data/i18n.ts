import type { Language } from '@/data/types';

const en = {
  'hero.title': 'Ariel Alejandro Ruiz',
  'hero.subtitle': 'Senior Backend & Platform Engineer',
  'download.cv': 'Download CV',
  experience: 'TODO: copy pending',
  'experience.contributions': 'Key contributions',
  stack: 'TODO: copy pending',
  contact: 'TODO: copy pending',
  'language.en': 'EN',
  'language.es': 'ES',
  'toggles.all': 'All',
  'toggles.platform': 'Platform',
  'toggles.ai-agentic': 'AI/Agentic',
  'toggles.product-ecommerce': 'Product/Ecommerce',
  'toggles.leadership': 'Leadership',
};

export type TranslationKey = keyof typeof en;

const es: Record<TranslationKey, string> = {
  'hero.title': 'Ariel Alejandro Ruiz',
  'hero.subtitle': 'Senior Backend & Platform Engineer',
  'download.cv': 'TODO: copy pending',
  experience: 'TODO: copy pending',
  'experience.contributions': 'Contribuciones clave',
  stack: 'TODO: copy pending',
  contact: 'TODO: copy pending',
  'language.en': 'EN',
  'language.es': 'ES',
  'toggles.all': 'Todos',
  'toggles.platform': 'TODO: copy pending',
  'toggles.ai-agentic': 'TODO: copy pending',
  'toggles.product-ecommerce': 'TODO: copy pending',
  'toggles.leadership': 'TODO: copy pending',
};

export const dictionary: Record<Language, Record<TranslationKey, string>> = { en, es };
