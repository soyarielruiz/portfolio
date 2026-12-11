import type { CvMapping, Experience, Language, ToggleType } from '@/data/types';

const cvFiles: CvMapping = {
  all: 'CV_Ariel_Ruiz_Infra.pdf',
  platform: 'CV_Ariel_Ruiz_Infra.pdf',
  'product-ecommerce': 'Ariel_Ruiz_SSE_Ecommerce.pdf',
  'ai-agentic': 'Ariel_Ruiz_Resume_SE.pdf',
  leadership: 'Ariel_Ruiz_SSE_Product.pdf',
};

export function filterByToggle(experiences: Experience[], toggle: ToggleType): Experience[] {
  if (toggle === 'all') return experiences;
  return experiences.filter((experience) => experience.tags.includes(toggle));
}

export function getCvPath(toggle: ToggleType): string {
  return `${import.meta.env.BASE_URL}${cvFiles[toggle]}`;
}

export function formatDateRange(start: string, end: string, lang: Language): string {
  const separators: Record<Language, string> = { en: ' – ', es: ' – ' };
  return `${start}${separators[lang]}${end}`;
}
