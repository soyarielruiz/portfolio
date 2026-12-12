import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { experiences } from '@/data/experience';
import { projects } from '@/data/projects';
import { stack } from '@/data/stack';
import type { Experience, ToggleType } from '@/data/types';
import { filterByToggle, formatDateRange, getCvPath, getFeaturedProjects, getProjectBySlug, getStackByDomain } from '@/data/utils';

describe('filterByToggle', () => {
  it("filterByToggle with 'all' returns all experiences", () => {
    expect(filterByToggle(experiences, 'all')).toEqual(experiences);
    expect(filterByToggle([], 'all')).toEqual([]);
  });

  it.each([
    ['platform', ['Frávega Tech', 'Toolbox', 'Eventbrite', 'Mercado Libre', 'Facultad de Ingeniería UBA']],
    ['ai-agentic', ['Frávega Tech']],
    ['leadership', ['Frávega Tech', 'Toolbox', 'Eventbrite', 'Mercado Libre', 'Alkemy']],
    ['product-ecommerce', ['Toolbox', 'Eventbrite', 'Mercado Libre', 'VN Studios', 'Easytech']],
  ] satisfies [ToggleType, string[]][])('returns all experiences tagged %s', (toggle, companies) => {
    expect(filterByToggle(experiences, toggle).map((experience) => experience.company.en)).toEqual(companies);
  });

  it('returns an empty array when no experiences match', () => {
    const input: Experience[] = [{
      id: 'test',
      company: { en: 'Test', es: 'Test' },
      role: { en: 'Test', es: 'Test' },
      start: 'Jan 2020',
      end: 'Feb 2020',
      tags: ['platform'],
      highlights: [],
    }];
    expect(filterByToggle(input, 'leadership')).toEqual([]);
    expect(filterByToggle([], 'platform')).toEqual([]);
  });
});

describe('getCvPath', () => {
  it.each([
    ['all', 'en', '/Ruiz_Ariel_Software_Engineer_ats.pdf'],
    ['platform', 'en', '/Ariel_Ruiz_Resume_Infra_EN.pdf'],
    ['platform', 'es', '/CV_Ariel_Ruiz_Infra.pdf'],
    ['product-ecommerce', 'en', '/Ariel_Ruiz_SSE_Ecommerce.pdf'],
    ['ai-agentic', 'en', '/Ariel_Ruiz_Resume_SE.pdf'],
    ['leadership', 'en', '/Ariel_Ruiz_SSE_Product.pdf'],
    ['all', 'es', '/CV_Ariel_Ruiz_Infra.pdf'],
    ['product-ecommerce', 'es', '/Ariel_Ruiz_CV_Ecomm_ES.pdf'],
    ['ai-agentic', 'es', '/Ariel_Ruiz_CV_BE_ES.pdf'],
    ['leadership', 'es', '/Ariel_Ruiz_CV_Prod_ES.pdf'],
  ] as const)('resolves %s and %s against the configured base', (toggle, lang, path) => {
    expect(getCvPath(toggle, lang)).toBe(`${import.meta.env.BASE_URL}${path.slice(1)}`);
  });

  it.each([
    ['all', 'en'], ['platform', 'en'], ['product-ecommerce', 'en'], ['ai-agentic', 'en'], ['leadership', 'en'],
    ['all', 'es'], ['platform', 'es'], ['product-ecommerce', 'es'], ['ai-agentic', 'es'], ['leadership', 'es'],
  ] as const)(
    'points to an existing public CV for %s and %s',
    (toggle, lang) => {
      const filename = getCvPath(toggle, lang).slice(import.meta.env.BASE_URL.length);
      expect(existsSync(resolve('public', filename))).toBe(true);
    },
  );
});

describe('formatDateRange', () => {
  it.each(['en', 'es'] as const)('formats the date range for %s', (lang) => {
    expect(formatDateRange('Feb 2025', 'Sep 2026', lang)).toBe('Feb 2025 – Sep 2026');
  });

  it('preserves different provided dates', () => {
    expect(formatDateRange('Jun 2023', 'Jan 2025', 'en')).toBe('Jun 2023 – Jan 2025');
  });
});

describe('getStackByDomain', () => {
  it('returns groups ordered by domain priority', () => {
    expect(getStackByDomain(stack).map(({ domain }) => domain.en)).toEqual([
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
    ]);
  });
});

describe('project lookups', () => {
  it('getFeaturedProjects returns only projects with featured=true, max 3', () => {
    expect(getFeaturedProjects(projects)).toHaveLength(3);
    expect(getFeaturedProjects(projects).every(({ featured }) => featured)).toBe(true);
    expect(getFeaturedProjects([...projects, { ...projects[0], slug: 'fourth-featured' }])).toHaveLength(3);
    expect(getFeaturedProjects([...projects, { ...projects[0], slug: 'not-featured', featured: false }])).toHaveLength(3);
  });

  it('getProjectBySlug returns the correct project or undefined', () => {
    expect(getProjectBySlug(projects, 'fravega-ai-platform')?.title.en).toBe('AI-Assisted Engineering Platform');
    expect(getProjectBySlug(projects, 'unknown-project')).toBeUndefined();
  });
});
