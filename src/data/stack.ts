import type { LocalizedText, StackGroup } from '@/data/types';

const name = (text: string): { name: LocalizedText } => ({ name: { en: text, es: text } });

export const stack: StackGroup[] = [
  {
    domain: { en: 'Languages', es: 'Lenguajes' },
    items: ['TypeScript / JavaScript (Node.js)', 'Python', 'Java', 'PHP'].map(name),
  },
  {
    domain: { en: 'Backend', es: 'Backend' },
    items: ['NestJS', 'Express', 'Django', 'Laravel', 'Spring (basic)'].map(name),
  },
  {
    domain: { en: 'Data', es: 'Datos' },
    items: [
      ...['PostgreSQL', 'MongoDB', 'Redis', 'DynamoDB', 'MySQL'].map(name),
      { ...name('OpenSearch / Elasticsearch'), note: { en: '15M events/day', es: '15M eventos/día' } },
    ],
  },
  {
    domain: { en: 'Infra & Cloud', es: 'Infra & Cloud' },
    items: ['AWS Lambda', 'AWS SQS', 'AWS SNS', 'AWS S3', 'API Gateway', 'ECS / ECR', 'ElastiCache', 'Cognito', 'IAM', 'Docker', 'Kubernetes', 'Terraform', 'AWS CDK', 'ArgoCD'].map(name),
  },
  {
    domain: { en: 'Observability', es: 'Observabilidad' },
    items: ['Datadog', 'New Relic', 'Sentry', 'Kibana'].map(name),
  },
  {
    domain: { en: 'Frontend', es: 'Frontend' },
    items: ['React', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3'].map(name),
  },
  {
    domain: { en: 'Messaging & Async', es: 'Mensajería & Async' },
    items: [
      ...['AWS SQS / SNS', 'Webhooks', 'Event-driven architecture'].map(name),
      { ...name('Fenix'), note: { en: 'REST-based internal messaging', es: 'mensajería interna REST-based' } },
    ],
  },
  {
    domain: { en: 'AI Engineering', es: 'Ingeniería de IA' },
    items: ['GitHub Copilot', 'BMAD methodology', 'MCP servers', 'Prompt engineering'].map(name),
  },
  {
    domain: { en: 'Testing', es: 'Testing' },
    items: ['Jest', 'Mocha', 'Chai', 'Integration testing', 'E2E testing', 'Load testing'].map(name),
  },
  {
    domain: { en: 'Product & Experimentation', es: 'Producto & Experimentación' },
    items: [
      { ...name('A/B testing (Split.io)'), note: { en: 'A/B testing (Split.io)', es: 'testing A/B con Split.io' } },
      name('Feature flags'),
      { ...name('CRO concepts'), note: { en: 'CRO concepts', es: 'conceptos de CRO' } },
      { ...name('product metrics'), note: { en: 'product metrics', es: 'métricas de producto' } },
      { ...name('data-informed decisions'), note: { en: 'data-informed decisions', es: 'decisiones basadas en datos' } },
    ],
  },
];
