import { lazy, Suspense, useEffect, useState } from 'react';

const MermaidFlowchart = lazy(() =>
  import('@/shared/ui/MermaidFlowchart').then((module) => ({ default: module.MermaidFlowchart })),
);

type MermaidDiagramProps = { loadError?: string; renderError?: string } & (
  | { chart: string; path?: never; title: string }
  | { chart?: never; path: string; title: string });

export function MermaidDiagram({ chart, path, title, loadError = 'Failed to load diagram.', renderError = 'Diagram could not be rendered.' }: MermaidDiagramProps) {
  const [source, setSource] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSource() {
      try {
        if (chart) {
          setSource(chart);
          return;
        }
        if (!path?.endsWith('.mmd')) throw new Error('Diagram path must reference a .mmd file.');
        const response = await fetch(`${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`);
        if (!response.ok) throw new Error(`Unable to load diagram (${response.status}).`);
        const text = await response.text();
        if (active) setSource(text);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : String(loadError));
      }
    }

    void loadSource();
    return () => { active = false; };
  }, [chart, path]);

  if (error) return <p role="alert" className="mt-4 text-sm text-danger" title={error}>{loadError}</p>;
  if (!source) return <div aria-busy="true" className="mt-4 min-h-8" />;

  return (
    <Suspense fallback={<div aria-busy="true" className="mt-4 min-h-8" />}>
      <MermaidFlowchart chart={source} title={title} renderError={renderError} />
    </Suspense>
  );
}
