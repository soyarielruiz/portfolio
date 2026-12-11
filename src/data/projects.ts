import type { Project } from '@/data/types';

export const projects: Project[] = [
  {
    slug: 'eventbrite-serverless-analytics',
    title: 'Serverless Analytics Platform',
    summary: 'End-to-end AWS serverless pipeline processing 15M newsletter events/day.',
    year: 2022,
    role: 'Software Engineer',
    stack: ['Python', 'Django', 'AWS Lambda', 'SQS', 'DynamoDB', 'OpenSearch', 'Redis', 'Kibana'],
    decisions: [
      {
        title: 'Async fan-out via SQS',
        detail: 'Decoupled ingestion from processing; enabled independent scaling and retry semantics for 15M newsletter events/day.',
      },
      {
        title: 'Redis for deduplication',
        detail: 'Eliminated duplicate event processing, reducing downstream load by ~30%.',
      },
      {
        title: 'OpenSearch for real-time query',
        detail: 'Gave product owners click-to-rate visibility per campaign across 15M newsletter events/day.',
      },
    ],
    metrics: [
      { label: 'Events/day', value: '15M' },
      { label: 'Team scale', value: '1 → 4 engineers' },
      { label: 'Throughput', value: '~3×' },
    ],
    diagram: '/diagrams/eventbrite-comms-tracking.mmd',
    featured: true,
  },
  {
    slug: 'fravega-ai-platform',
    title: 'AI-Assisted Engineering Platform',
    summary: 'Agentic AI dev platform (Copilot + BMAD + MCP) that cut a 25-point sprint to under one week.',
    year: 2025,
    role: 'Software Engineer (Backend/Platform)',
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Jest', 'GitHub Copilot', 'MCP', 'Docker', 'Kubernetes'],
    decisions: [
      {
        title: 'MCP server for error triage',
        detail: 'AI-driven production error handling on legacy services with controlled permissions; project incidents measured 1-2/day → 1-2/month.',
      },
      {
        title: 'BMAD prompt-driven workflow',
        detail: 'Standardized AI-assisted code review across the engineering team; project scope: 25-point sprint → under one week.',
      },
      {
        title: 'Testing strategy as quality gate',
        detail: 'Integration + e2e + load tests for 5 services; incidents 1-2/day → 1-2/month.',
      },
    ],
    metrics: [
      { label: 'Sprint scope', value: '25 pts → <1 week' },
      { label: 'Incidents', value: '1-2/day → 1-2/month' },
      { label: 'Dispatch ops', value: '16h → 2h' },
    ],
    featured: true,
  },
  {
    slug: 'toolbox-payment-integrations',
    title: 'Async Payment Integrations',
    summary: 'Scaled payment gateway integrations from 0 to 4 production clients with webhook-driven flows.',
    year: 2024,
    role: 'Software Engineer',
    stack: ['Node.js', 'PostgreSQL', 'Stripe', 'dLocal', 'MercadoPago', 'Webhooks'],
    decisions: [
      {
        title: 'Webhook-driven Stripe flows',
        detail: 'Replaced polling with async webhooks; failure rate down ~40%.',
      },
      {
        title: '$0 authorization card validation',
        detail: 'Minimized failed charges with pre-authorization flows; production clients scaled 0 → 4.',
      },
      {
        title: 'End-to-end client onboarding',
        detail: 'Alternative payment methods and custom purchase flows from design to production; scaled to 4 clients.',
      },
    ],
    metrics: [
      { label: 'Production clients', value: '0 → 4' },
      { label: 'Failure reduction', value: '~40%' },
    ],
    featured: true,
  },
];
