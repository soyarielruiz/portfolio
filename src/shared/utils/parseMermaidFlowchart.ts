type Shape = 'external' | 'database' | 'service';
export type MermaidNode = { id: string; label: string; shape: Shape; className: string };
export type MermaidData = { nodes: MermaidNode[]; edges: { from: string; to: string }[]; styles: Map<string, Record<string, string>> };
type Position = { x: number; y: number };

const nodePattern = /([A-Za-z]\w*)\s*(\[\(.*?\)\]|\[\/.*?\/\]|\[.*?\])/g;
const edgePattern = /([A-Za-z]\w*)(?:\s*(?:\[\(.*?\)\]|\[\/.*?\/\]|\[.*?\]))?\s*-->\s*([A-Za-z]\w*)/;

export function parseMermaidFlowchart(chart: string): MermaidData {
  const nodes = new Map<string, MermaidNode>();
  const edges: MermaidData['edges'] = [];
  const styles = new Map<string, Record<string, string>>();
  const classes = new Map<string, string>();

  for (const rawLine of chart.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith('classDef ')) {
      const [, name, declarations = ''] = line.match(/^classDef\s+(\w+)\s+(.*)$/) ?? [];
      styles.set(name, Object.fromEntries(
        declarations.split(',').map((entry) => entry.trim().split(':')).filter(([key, value]) => key && value),
      ));
      continue;
    }
    if (line.startsWith('class ')) {
      const [, ids = '', className = ''] = line.match(/^class\s+(.+)\s+(\w+)$/) ?? [];
      ids.split(',').forEach((id) => classes.set(id.trim(), className));
      continue;
    }

    for (const match of line.matchAll(nodePattern)) {
      const [, id, definition] = match;
      const database = definition.startsWith('[(');
      const external = definition.startsWith('[/');
      const label = database || external ? definition.slice(2, -2) : definition.slice(1, -1);
      nodes.set(id, { id, label, shape: database ? 'database' : external ? 'external' : 'service', className: '' });
    }
    const edge = line.match(edgePattern);
    if (edge) edges.push({ from: edge[1], to: edge[2] });
  }

  for (const id of new Set(edges.flatMap(({ from, to }) => [from, to]))) {
    if (!nodes.has(id)) nodes.set(id, { id, label: id, shape: 'service', className: '' });
  }
  for (const [id, className] of classes) {
    const node = nodes.get(id);
    if (node) nodes.set(id, { ...node, className });
  }
  if (!/^flowchart\s+(TD|LR)\b/m.test(chart) || nodes.size === 0) {
    throw new Error('Diagram must contain a supported Mermaid flowchart.');
  }

  return { nodes: [...nodes.values()], edges, styles };
}

export function getMermaidPositions({ nodes, edges }: MermaidData) {
  const ranks = new Map(nodes.map(({ id }) => [id, 0]));
  for (let pass = 0; pass < nodes.length; pass += 1) {
    for (const { from, to } of edges) {
      ranks.set(to, Math.max(ranks.get(to) ?? 0, (ranks.get(from) ?? 0) + 1));
    }
  }

  const positions = new Map<string, Position>();
  const levels = new Map<number, MermaidNode[]>();
  for (const node of nodes) {
    const rank = ranks.get(node.id) ?? 0;
    levels.set(rank, [...(levels.get(rank) ?? []), node]);
  }
  for (const [rank, items] of levels) {
    items.forEach(({ id }, index) => positions.set(id, { x: index * 300 + 40, y: rank * 112 + 16 }));
  }
  return { positions, levels };
}
