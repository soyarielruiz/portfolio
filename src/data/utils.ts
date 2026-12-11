import type { CvMapping, Experience, Language, Project, StackGroup, ToggleType } from '@/data/types';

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

const domainPriority = [
  'Languages',
  'Backend',
  'Data',
  'Infra & Cloud',
  'Observability',
  'Frontend',
  'Messaging & Async',
  'AI Engineering',
  'Testing',
  'Product',
];

export function getStackByDomain(groups: StackGroup[]): StackGroup[] {
  const priority = (domain: string) => {
    const index = domainPriority.indexOf(domain);
    return index === -1 ? domainPriority.length : index;
  };
  return [...groups].sort((first, second) => priority(first.domain) - priority(second.domain));
}

export function getFeaturedProjects(projects: Project[]): Project[] {
  return projects.filter(({ featured }) => featured).slice(0, 3);
}

export function getProjectBySlug(projects: Project[], slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
