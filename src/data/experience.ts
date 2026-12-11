import type { Experience } from '@/data/types';

export const experiences: Experience[] = [
  {
    id: 'fravega-tech',
    company: { en: 'Frávega Tech', es: 'Frávega Tech' },
    role: { en: 'Software Engineer (Backend/Platform)', es: 'Ingeniero de Software (Backend/Plataforma)' },
    start: 'Feb 2025', end: 'Sep 2026',
    tags: ['platform', 'ai-agentic', 'leadership'],
    highlights: [
      { en: 'Reduced 25-point sprint scope to <1 week via Copilot+BMAD+MCP server', es: 'Reduje el alcance de un sprint de 25 puntos a menos de 1 semana con Copilot+BMAD+MCP' },
      { en: 'Cut production incidents from 1-2/day to 1-2/month', es: 'Reduje incidentes en producción de 1-2/día a 1-2/mes' },
      { en: 'Reduced dispatch ops from 2x8h shifts to 2h total', es: 'Reduje operaciones de despacho de 2 turnos de 8h a 2h en total' },
    ],
  },
  {
    id: 'toolbox',
    company: { en: 'Toolbox', es: 'Toolbox' },
    role: { en: 'Software Engineer', es: 'Ingeniero de Software' },
    start: 'Jun 2023', end: 'Jan 2025',
    tags: ['product-ecommerce', 'platform', 'leadership'],
    highlights: [
      { en: 'Scaled payment integrations from 0 to 4 production clients (Universal+)', es: 'Escale integraciones de pagos de 0 a 4 clientes en producción (Universal+)' },
      { en: 'Reduced payment failures by ~40% via incident documentation and runbooks', es: 'Reduje fallas de pago en ~40% mediante documentación de incidentes y runbooks' },
      { en: 'Led technical agreements with team, PO and client to unblock features in a 3-dev squad', es: 'Lideré acuerdos técnicos con el equipo, PO y cliente para desbloquear features en un squad de 3 devs' },
    ],
  },
  {
    id: 'eventbrite',
    company: { en: 'Eventbrite', es: 'Eventbrite' },
    role: { en: 'Software Engineer', es: 'Ingeniero de Software' },
    start: 'Aug 2021', end: 'Jun 2023',
    tags: ['platform', 'product-ecommerce', 'leadership'],
    highlights: [
      { en: 'Built AWS serverless analytics platform processing 15M newsletters/day', es: 'Construí plataforma serverless en AWS procesando 15M newsletters/día' },
      { en: 'Scaled team from 1 to 4 engineers, tripling throughput via ADRs', es: 'Escale el equipo de 1 a 4 ingenieros, triplicando throughput con ADRs' },
      { en: 'Ran A/B tests with Split.io for Canada vs. global email strategies', es: 'Ejecuté tests A/B con Split.io para estrategias de email en Canadá vs. global' },
    ],
  },
  {
    id: 'mercado-libre',
    company: { en: 'Mercado Libre', es: 'Mercado Libre' },
    role: { en: 'Backend Developer', es: 'Desarrollador Backend' },
    start: 'Nov 2019', end: 'Jul 2021',
    tags: ['platform', 'product-ecommerce', 'leadership'],
    highlights: [
      { en: 'Led checkout redesign serving 3.6K+ req/s across 4 LATAM markets', es: 'Lideré rediseño del checkout sirviendo 3.6K+ req/s en 4 mercados LATAM' },
      { en: 'Saved ~$1M USD/week by reducing error telemetry from 2.5PB to 0.4GB', es: 'Ahorre ~$1M USD/semana reduciendo telemetría de errores de 2.5PB a 0.4GB' },
      { en: 'Migrated services with Terraform IaC, defining ownership and contracts', es: 'Migré servicios con Terraform IaC, definiendo ownership y contratos' },
    ],
  },
  {
    id: 'alkemy', company: { en: 'Alkemy', es: 'Alkemy' },
    role: { en: 'IT Mentor (Node.js) / Scrum Master', es: 'Mentor IT (Node.js) / Scrum Master' },
    start: 'Apr 2022', end: 'Oct 2022', tags: ['leadership'],
    highlights: [{ en: 'Mentored groups of up to 8 students; reviewed PRs as Scrum Master', es: 'Mentoreé grupos de hasta 8 estudiantes; revisé PRs como Scrum Master' }],
  },
  {
    id: 'vn-studios', company: { en: 'VN Studios', es: 'VN Studios' },
    role: { en: 'Developer (Ecommerce)', es: 'Desarrollador (Ecommerce)' },
    start: 'Jul 2018', end: 'May 2019', tags: ['product-ecommerce'],
    highlights: [{ en: 'Administered Halsbrook Magento store; integrated NetSuite via AWS SQS', es: 'Administre tienda Magento de Halsbrook; integré NetSuite vía AWS SQS' }],
  },
  {
    id: 'easytech', company: { en: 'Easytech', es: 'Easytech' },
    role: { en: 'Software Developer', es: 'Desarrollador de Software' },
    start: 'Oct 2015', end: 'Jul 2018', tags: ['product-ecommerce'],
    highlights: [{ en: 'Developed custom Drupal modules for enterprise clients', es: 'Desarrollé módulos Drupal custom para clientes enterprise' }],
  },
  {
    id: 'facultad-de-ingenieria-uba', company: { en: 'Facultad de Ingeniería UBA', es: 'Facultad de Ingeniería UBA' },
    role: { en: 'IT Technician', es: 'Técnico IT' },
    start: 'Apr 2013', end: 'Jul 2018', tags: ['platform'],
    highlights: [{ en: '5+ years supporting systems and users in a public institution', es: '5+ años dando soporte a sistemas y usuarios en organismo público' }],
  },
];
