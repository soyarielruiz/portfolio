---
name: architecture-diagrams
load: when-creating-or-editing-diagrams
---
# Architecture Diagrams & Confidentiality Guardrails

The portfolio includes architecture diagrams (Mermaid.js) to demonstrate systems thinking.
Follow these abstraction rules to prevent NDA breaches.

## 1. Confidentiality Checklist (fail any → reject)
- [ ] No internal tool names (e.g., "Fenix" → "Internal Message Broker (REST)")
- [ ] No internal DB/service names (e.g., "Frávega Customer DB" → "Legacy Data Store")
- [ ] No ARNs, endpoints, account IDs, or bucket names
- [ ] Public SaaS providers (Sparkpost, Stripe, SendGrid) are allowed as external nodes
- [ ] AWS/GCP standard services are allowed by their public names

## 2. Approved Diagrams (verified safe)

### Eventbrite — Comms Tracking (Serverless Analytics)
File: `src/data/diagrams/eventbrite-comms-tracking.mmd`
Flow: Sparkpost Webhook → Lambda Orchestrator → SQS → Lambda OLAP (CTR generation) → fan-out to Firehose/S3 (archival), Redis (dedup), Redis (partial metrics). Cron Lambda consumes processed metrics → updates OpenSearch → Dashboard.
Metric to display alongside: "15M newsletter events/day".

### Frávega — Legacy to Microservices Migration (abstract)
Flow: Monolith → [Adapter Layer] → Internal Message Broker (REST) → New Microservices (5 services).
Do NOT name "Fenix". Do NOT name internal services.

### Toolbox — Async Payment Webhooks
Flow: Client → Payment Gateway (Stripe/dLocal/MercadoPago) → Webhook → Queue → Processor → DB.
Show $0 auth flow and refund tracking as side branches.

## 3. Mermaid.js Constraints
- Use `flowchart TD` or `flowchart LR`. Subgraphs allowed for bounded contexts.
- Nodes < 15 words. Use `<br/>` for line breaks inside labels.
- Distinct shapes per layer: `[/External/]`, `[(Queue/DB)]`, `[Lambda/Service]`, `[Dashboard]`.
- Define `classDef` blocks for dark-mode-compatible colors (see Eventbrite diagram as reference).
- Keep diagrams under 25 nodes. If larger, split into "Ingestion" and "Consume" subgraphs.

## 4. Rule
If a requested diagram fails the confidentiality checklist, abstract it to the generic design pattern before generating Mermaid code. Flag the conflict to the user.
