import type { CvMapping, Experience, Language, Project, StackGroup, ToggleType } from '@/data/types';

const cvFiles: CvMapping = {
  all: { en: 'Ruiz_Ariel_Software_Engineer_ats.pdf', es: 'CV_Ariel_Ruiz_Infra.pdf' },
  platform: { en: 'Ruiz_Ariel_Software_Engineer_ats.pdf', es: 'CV_Ariel_Ruiz_Infra.pdf' },
  'product-ecommerce': { en: 'Ariel_Ruiz_SSE_Ecommerce.pdf', es: 'CV_Ariel_Ruiz_Infra.pdf' },
  'ai-agentic': { en: 'Ariel_Ruiz_Resume_SE.pdf', es: 'CV_Ariel_Ruiz_Infra.pdf' },
  leadership: { en: 'Ariel_Ruiz_SSE_Product.pdf', es: 'CV_Ariel_Ruiz_Infra.pdf' },
};

export function filterByToggle(experiences: Experience[], toggle: ToggleType): Experience[] {
  if (toggle === 'all') return experiences;
  return experiences.filter((experience) => experience.tags.includes(toggle));
}

export function getCvPath(toggle: ToggleType, lang: Language): string {
  return `${import.meta.env.BASE_URL}${cvFiles[toggle][lang]}`;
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
  'Product & Experimentation',
];

export function getStackByDomain(groups: StackGroup[]): StackGroup[] {
  const priority = (domain: string) => {
    const index = domainPriority.indexOf(domain);
    return index === -1 ? domainPriority.length : index;
  };
  return [...groups].sort((first, second) => priority(first.domain.en) - priority(second.domain.en));
}

export function getFeaturedProjects(projects: Project[]): Project[] {
  return projects.filter(({ featured }) => featured).slice(0, 3);
}

export function getProjectBySlug(projects: Project[], slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
