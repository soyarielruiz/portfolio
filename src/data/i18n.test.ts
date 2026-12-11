import { expect, it } from 'vitest';
import { dictionary } from '@/data/i18n';

it('provides matching translation keys and approved translations', () => {
  expect(Object.keys(dictionary.es).sort()).toEqual(Object.keys(dictionary.en).sort());
  expect(dictionary.en['contact.submit']).toBe('Send message');
  expect(dictionary.es['contact.submit']).toBe('Enviar mensaje');
  expect(dictionary.es['hero.subtitle']).toBe('Ingeniero Senior Backend & Plataforma');
  expect(dictionary.es['projects.decisions']).toBe('Decisiones');
});
