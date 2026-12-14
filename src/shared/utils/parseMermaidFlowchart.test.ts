import { expect, it } from 'vitest';
import { parseMermaidFlowchart } from '@/shared/utils/parseMermaidFlowchart';

it('preserves links that start from a labeled external node', () => {
  const diagram = parseMermaidFlowchart(
    'flowchart TD\n  Sparkpost[/Sparkpost Webhook/] --> Orchestrator[Lambda Orchestrator]',
  );

  expect(diagram.edges).toEqual([{ from: 'Sparkpost', to: 'Orchestrator' }]);
  expect(diagram.nodes.map(({ id, label }) => ({ id, label }))).toEqual([
    { id: 'Sparkpost', label: 'Sparkpost Webhook' },
    { id: 'Orchestrator', label: 'Lambda Orchestrator' },
  ]);
});
