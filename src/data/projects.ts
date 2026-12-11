import type { Project } from '@/data/types';

export const projects: Project[] = [
  {
    slug: 'eventbrite-serverless-analytics',
    title: { en: 'Serverless Analytics Platform', es: 'Plataforma de Analítica Serverless' },
    summary: { en: 'End-to-end AWS serverless pipeline processing 15M newsletter events/day.', es: 'Pipeline serverless end-to-end en AWS procesando 15M de eventos de newsletter/día.' },
    year: 2022,
    role: { en: 'Software Engineer', es: 'Ingeniero de Software' },
    stack: ['Python', 'Django', 'AWS Lambda', 'SQS', 'DynamoDB', 'OpenSearch', 'Redis', 'Kibana'],
    decisions: [
      {
        title: { en: 'Async fan-out via SQS', es: 'Fan-out asíncrono vía SQS' },
        detail: { en: 'Decoupled ingestion from processing via SQS, sustaining 15M newsletter events/day with retry semantics.', es: 'Desacoplé ingesta de procesamiento vía SQS, sosteniendo 15M de eventos de newsletter/día con semántica de retry.' },
      },
      {
        title: { en: 'Redis for deduplication', es: 'Redis para deduplicación' },
        detail: { en: 'Redis deduplicated incoming events, protecting the 15M/day pipeline from duplicate processing.', es: 'Redis deduplicó eventos entrantes, protegiendo el pipeline de 15M/día de procesamiento duplicado.' },
      },
      {
        title: { en: 'OpenSearch for real-time query', es: 'OpenSearch para query en tiempo real' },
        detail: { en: 'OpenSearch enabled real-time per-campaign query across 15M daily events, removing the need for custom dashboards.', es: 'OpenSearch habilitó query en tiempo real por campaña sobre 15M de eventos/día, sin dashboards custom.' },
      },
    ],
    metrics: [
      { label: { en: 'Events/day', es: 'Eventos/día' }, value: { en: '15M', es: '15M' } },
      { label: { en: 'Team scale', es: 'Escala de equipo' }, value: { en: '1 → 4 engineers', es: '1 → 4 ingenieros' } },
      { label: { en: 'Throughput', es: 'Throughput' }, value: { en: '~3×', es: '~3×' } },
    ],
    diagram: '/diagrams/eventbrite-comms-tracking.mmd',
    featured: true,
  },
  {
    slug: 'fravega-ai-platform',
    title: { en: 'AI-Assisted Engineering Platform', es: 'Plataforma de Ingeniería Asistida por IA' },
    summary: { en: 'Agentic AI dev platform (Copilot + BMAD + MCP) that cut a 25-point sprint to under one week.', es: 'Plataforma de desarrollo agéntico (Copilot + BMAD + MCP) que redujo un sprint de 25 puntos a menos de una semana.' },
    year: 2025,
    role: { en: 'Software Engineer (Backend/Platform)', es: 'Ingeniero de Software (Backend/Plataforma)' },
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Jest', 'GitHub Copilot', 'MCP', 'Docker', 'Kubernetes'],
    decisions: [
      {
        title: { en: 'MCP server for error triage', es: 'MCP server para triage de errores' },
        detail: { en: 'MCP server for AI-driven error triage on legacy services; part of the strategy that cut incidents from 1-2/day to 1-2/month.', es: 'MCP server para triage de errores con IA en servicios legacy; parte de la estrategia que redujo incidentes de 1-2/día a 1-2/mes.' },
      },
      {
        title: { en: 'BMAD prompt-driven workflow', es: 'Workflow prompt-driven con BMAD' },
        detail: { en: 'Standardized prompt-driven development and AI code review via BMAD, cutting a 25-point sprint scope to under one week.', es: 'Estandaricé desarrollo prompt-driven y code review con IA vía BMAD, reduciendo un sprint de 25 puntos a menos de una semana.' },
      },
      {
        title: { en: 'Testing strategy as quality gate', es: 'Testing strategy como quality gate' },
        detail: { en: 'Integration + e2e + load tests for 5 services; incidents 1-2/day → 1-2/month.', es: 'Tests de integración + e2e + load para 5 servicios; incidentes 1-2/día → 1-2/mes.' },
      },
    ],
    metrics: [
      { label: { en: 'Sprint scope', es: 'Alcance de sprint' }, value: { en: '25 pts → <1 week', es: '25 puntos → <1 semana' } },
      { label: { en: 'Incidents', es: 'Incidentes' }, value: { en: '1-2/day → 1-2/month', es: '1-2/día → 1-2/mes' } },
      { label: { en: 'Dispatch ops', es: 'Operaciones de despacho' }, value: { en: '16h → 2h', es: '16h → 2h' } },
    ],
    featured: true,
  },
  {
    slug: 'toolbox-payment-integrations',
    title: { en: 'Async Payment Integrations', es: 'Integraciones de Pagos Asíncronas' },
    summary: { en: 'Scaled payment gateway integrations from 0 to 4 production clients with webhook-driven flows.', es: 'Escale integraciones de pasarelas de pago de 0 a 4 clientes en producción con flujos webhook-driven.' },
    year: 2024,
    role: { en: 'Software Engineer', es: 'Ingeniero de Software' },
    stack: ['Node.js', 'PostgreSQL', 'Stripe', 'dLocal', 'MercadoPago', 'Webhooks'],
    decisions: [
      {
        title: { en: 'Webhook-driven Stripe flows', es: 'Flujos de Stripe vía webhooks' },
        detail: { en: 'Replaced polling with async webhooks; failure rate down ~40%.', es: 'Reemplacé polling con webhooks asíncronos; tasa de fallas bajó ~40%.' },
      },
      {
        title: { en: '$0 authorization card validation', es: 'Validación de tarjeta con $0 authorization' },
        detail: { en: '$0 authorization card validation minimized failed charges, contributing to ~40% payment failure reduction.', es: 'Validación de tarjeta con $0 authorization minimizó cargos fallidos, aportando a ~40% de reducción de fallas de pago.' },
      },
      {
        title: { en: 'End-to-end client onboarding', es: 'Onboarding end-to-end de cliente' },
        detail: { en: 'Onboarded Universal+ end-to-end with alternative payment methods, part of scaling 0 to 4 production clients.', es: 'Onboardeé Universal+ end-to-end con métodos de pago alternativos, parte del escalamiento de 0 a 4 clientes en producción.' },
      },
    ],
    metrics: [
      { label: { en: 'Production clients', es: 'Clientes en producción' }, value: { en: '0 → 4', es: '0 → 4' } },
      { label: { en: 'Failure reduction', es: 'Reducción de fallas' }, value: { en: '~40%', es: '~40%' } },
    ],
    featured: true,
  },
];
