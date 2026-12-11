import { useId } from 'react';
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
  const { nodes, edges, styles } = data;
  const { positions, levels } = getMermaidPositions(data);
  const width = Math.max(300, ...[...levels.values()].map((level) => level.length * 300));
  const height = Math.max(112, levels.size * 112);

  return (
    <div className="mt-4 overflow-x-auto">
      <svg
        role="img"
        aria-labelledby={`${id}-title`}
        width={width}
        height={height}
        className="max-w-none"
        viewBox={`0 0 ${width} ${height}`}
      >
      <title id={`${id}-title`}>{title}</title>
      <defs>
        <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#a3a3a3" />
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
            stroke="#a3a3a3"
            markerEnd={`url(#${id}-arrow)`}
          />
        );
      })}
      {nodes.map(({ id: nodeId, label, shape, className }) => {
        const position = positions.get(nodeId);
        if (!position) return null;
        const style = styles.get(className) ?? {};
        const fill = style.fill ?? '#121212';
        const stroke = style.stroke ?? '#22c55e';
        const color = style.color ?? '#e5e5e5';
        const lines = label.split(/<br\s*\/?>/i);
        return (
          <g key={nodeId}>
            {shape === 'database' ? (
              <ellipse cx={position.x + 110} cy={position.y + 30} rx="110" ry="30" fill={fill} stroke={stroke} />
            ) : shape === 'external' ? (
              <path d={`M${position.x + 16} ${position.y} H${position.x + 204} L${position.x + 220} ${position.y + 60} H${position.x} Z`} fill={fill} stroke={stroke} />
            ) : (
              <rect x={position.x} y={position.y} width="220" height="60" rx="6" fill={fill} stroke={stroke} />
            )}
            {lines.map((part, index) => (
              <text
                key={`${nodeId}-${index}`}
                x={position.x + 110}
                y={position.y + 30 + (index - (lines.length - 1) / 2) * 18}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={color}
                fontSize="14"
              >
                {part}
              </text>
            ))}
          </g>
        );
      })}
      </svg>
    </div>
  );
}
