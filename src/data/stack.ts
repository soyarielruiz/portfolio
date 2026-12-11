import type { StackGroup } from '@/data/types';

export const stack: StackGroup[] = [
  {
    domain: 'Languages',
    items: [
      { name: 'TypeScript / JavaScript (Node.js)' },
      { name: 'Python' },
      { name: 'Java' },
      { name: 'PHP' },
    ],
  },
  {
    domain: 'Backend',
    items: [
      { name: 'NestJS' },
      { name: 'Express' },
      { name: 'Django' },
      { name: 'Laravel' },
      { name: 'Spring (basic)' },
    ],
  },
  {
    domain: 'Data',
    items: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
      { name: 'DynamoDB' },
      { name: 'MySQL' },
      { name: 'OpenSearch / Elasticsearch', note: '15M events/day' },
    ],
  },
  {
    domain: 'Infra & Cloud',
    items: [
      { name: 'AWS Lambda' },
      { name: 'AWS SQS' },
      { name: 'AWS SNS' },
      { name: 'AWS S3' },
      { name: 'API Gateway' },
      { name: 'ECS / ECR' },
      { name: 'ElastiCache' },
      { name: 'Cognito' },
      { name: 'IAM' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'Terraform' },
      { name: 'AWS CDK' },
      { name: 'ArgoCD' },
    ],
  },
  {
    domain: 'Observability',
    items: [
      { name: 'Datadog' },
      { name: 'New Relic' },
      { name: 'Sentry' },
      { name: 'Kibana' },
    ],
  },
  {
    domain: 'Frontend',
    items: [
      { name: 'React' },
      { name: 'Vite' },
      { name: 'Tailwind CSS' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    domain: 'Messaging & Async',
    items: [
      { name: 'AWS SQS / SNS' },
      { name: 'Webhooks' },
      { name: 'Event-driven architecture' },
      { name: 'Fenix (REST-based internal messaging)' },
    ],
  },
  {
    domain: 'AI Engineering',
    items: [
      { name: 'GitHub Copilot' },
      { name: 'BMAD methodology' },
      { name: 'MCP servers' },
      { name: 'Prompt engineering' },
    ],
  },
  {
    domain: 'Testing',
    items: [
      { name: 'Jest' },
      { name: 'Mocha' },
      { name: 'Chai' },
      { name: 'Integration testing' },
      { name: 'E2E testing' },
      { name: 'Load testing' },
    ],
  },
  {
    domain: 'Product',
    items: [
      { name: 'A/B testing (Split.io)' },
      { name: 'Feature flags' },
      { name: 'CRO concepts' },
    ],
  },
];
