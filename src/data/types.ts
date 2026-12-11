export type ToggleType = 'all' | 'platform' | 'ai-agentic' | 'product-ecommerce' | 'leadership';

export type Experience = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  tags: ToggleType[];
  highlights: string[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: number;
  role: string;
  stack: string[];
  decisions: { title: string; detail: string }[];
  metrics?: { label: string; value: string }[];
  diagram?: string;
  featured?: boolean;
};

export type StackGroup = {
  domain: string;
  items: { name: string; note?: string }[];
};

export type Language = 'en' | 'es';

export type CvMapping = Record<ToggleType, string>;
