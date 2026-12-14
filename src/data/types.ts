export type ToggleType = 'all' | 'platform' | 'ai-agentic' | 'product-ecommerce' | 'leadership';

export type Language = 'en' | 'es';
export type LocalizedText = Record<Language, string>;

export type Experience = {
  id: string;
  company: LocalizedText;
  role: LocalizedText;
  start: string;
  end: string;
  tags: ToggleType[];
  highlights: LocalizedText[];
  context?: LocalizedText;
  problem?: LocalizedText;
  solution?: LocalizedText;
  learning?: LocalizedText;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  year: number;
  role: LocalizedText;
  stack: string[];
  decisions: { title: LocalizedText; detail: LocalizedText }[];
  metrics?: { label: LocalizedText; value: LocalizedText }[];
  diagram?: string;
  featured?: boolean;
};

export type StackGroup = {
  domain: LocalizedText;
  items: { name: LocalizedText; note?: LocalizedText }[];
};

export type CvMapping = Record<ToggleType, LocalizedText>;
