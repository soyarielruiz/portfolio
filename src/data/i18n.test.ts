import { describe, expect, it } from 'vitest';
import { dictionary } from '@/data/i18n';

describe('dictionary', () => {
  it('uses approved labels and keeps all other copy pending', () => {
    const keys = [
      'hero.title',
      'hero.subtitle',
      'download.cv',
      'experience',
      'experience.contributions',
      'stack',
      'contact',
      'language.en',
      'language.es',
      'toggles.all',
      'toggles.platform',
      'toggles.ai-agentic',
      'toggles.product-ecommerce',
      'toggles.leadership',
    ];
    expect(Object.keys(dictionary.en)).toEqual(keys);
    expect(Object.keys(dictionary.es)).toEqual(keys);
    expect(dictionary.en).toEqual({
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
    });
    expect(dictionary.es).toEqual({
      ...Object.fromEntries(keys.map((key) => [key, 'TODO: copy pending'])),
      'hero.title': 'Ariel Alejandro Ruiz',
      'hero.subtitle': 'Senior Backend & Platform Engineer',
      'experience.contributions': 'Contribuciones clave',
      'language.en': 'EN',
      'language.es': 'ES',
      'toggles.all': 'Todos',
    });
  });
});
