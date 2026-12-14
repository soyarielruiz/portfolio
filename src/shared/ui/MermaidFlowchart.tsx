import { useId } from 'react';
import { ArrowDown } from 'lucide-react';
import { getMermaidPositions, parseMermaidFlowchart } from '@/shared/utils/parseMermaidFlowchart';

export function MermaidFlowchart({ chart, title, renderError }: { chart: string; title: string; renderError: string }) {
  const id = useId().replaceAll(':', '');
  let data;
  try {
    data = parseMermaidFlowchart(chart);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    return <p role="alert" title={reason} className="mt-4 text-sm text-danger">{renderError}</p>;
  }
  const { nodes, edges } = data;
  const { positions, levels } = getMermaidPositions(data);
  const desktopWidth = Math.max(300, ...[...levels.values()].map((level) => level.length * 300));
  const desktopHeight = Math.max(112, levels.size * 112);
  const nodeLabels = new Map(nodes.map(({ id: nodeId, label }) => [
    nodeId,
    label.replace(/<br\s*\/?>/gi, ' '),
  ]));

  function renderHorizontalDiagram() {
    return (
      <svg
        role="img"
        aria-labelledby={`${id}-title`}
        width={desktopWidth}
        height={desktopHeight}
        className="h-auto w-full max-w-full"
        viewBox={`0 0 ${desktopWidth} ${desktopHeight}`}
      >
        <title id={`${id}-title`}>{title}</title>
        <defs>
          <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" fill="var(--text-muted)" />
          </marker>
        </defs>
        {edges.map(({ from, to }) => {
          const start = positions.get(from);
          const end = positions.get(to);
          if (!start || !end) return null;
          return (
            <line
              key={`${from}-${to}`}
              x1={start.x + 110}
              y1={start.y + 60}
              x2={end.x + 110}
              y2={end.y}
              stroke="var(--text-muted)"
              markerEnd={`url(#${id}-arrow)`}
            />
          );
        })}
        {nodes.map(({ id: nodeId, label, shape }) => {
          const position = positions.get(nodeId);
          if (!position) return null;
          const lines = label.split(/<br\s*\/?>/i);
          return (
            <g key={nodeId}>
              {shape === 'database' ? (
                <ellipse cx={position.x + 110} cy={position.y + 30} rx="110" ry="30" fill="var(--bg-card)" stroke="var(--border)" />
              ) : shape === 'external' ? (
                <path d={`M${position.x + 16} ${position.y} H${position.x + 204} L${position.x + 220} ${position.y + 60} H${position.x} Z`} fill="var(--bg-card)" stroke="var(--border)" />
              ) : (
                <rect x={position.x} y={position.y} width="220" height="60" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
              )}
              {lines.map((part, index) => (
                <text
                  key={`${nodeId}-${index}`}
                  x={position.x + 110}
                  y={position.y + 30 + (index - (lines.length - 1) / 2) * 18}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="var(--text)"
                  fontSize="14"
                >
                  {part}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <div className="min-w-0">
      <div className="hidden md:block">{renderHorizontalDiagram()}</div>
      <ol aria-label={title} className="space-y-3 md:hidden">
        {edges.map(({ from, to }) => (
          <li key={`${from}-${to}`} className="flex flex-col items-center gap-2">
            <span className="w-full rounded-xl border border-border bg-[var(--bg-card)] p-3 text-center text-sm text-foreground">
              {nodeLabels.get(from) ?? from}
            </span>
            <ArrowDown aria-hidden="true" size={18} className="text-foreground-muted" />
            <span className="w-full rounded-xl border border-border bg-[var(--bg-card)] p-3 text-center text-sm text-foreground">
              {nodeLabels.get(to) ?? to}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
