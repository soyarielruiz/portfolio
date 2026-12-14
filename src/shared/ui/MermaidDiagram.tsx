import { lazy, Suspense, useEffect, useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const MermaidFlowchart = lazy(() =>
  import('@/shared/ui/MermaidFlowchart').then((module) => ({ default: module.MermaidFlowchart })),
);

type MermaidDiagramProps = { loadError?: string; renderError?: string } & (
  | { chart: string; path?: never; title: string }
  | { chart?: never; path: string; title: string });

export function MermaidDiagram({ chart, path, title, loadError = 'Failed to load diagram.', renderError = 'Diagram could not be rendered.' }: MermaidDiagramProps) {
  const id = useId();
  const [source, setSource] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [desktop, setDesktop] = useState(() =>
    typeof window.matchMedia !== 'function' || window.matchMedia('(min-width: 768px)').matches,
  );
  const [requested, setRequested] = useState(desktop);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => {
      setDesktop(media.matches);
      if (media.matches) setRequested(true);
    };
    media.addEventListener('change', update);
    update();
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!requested) return;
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
  }, [chart, path, requested]);

  return (
    <div className="mt-6 min-w-0">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={`${id}-diagram`}
        onClick={() => {
          setRequested(true);
          setExpanded((isExpanded) => !isExpanded);
        }}
        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-border px-4 text-left font-semibold text-foreground hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:hidden"
      >
        <span>View architecture</span>
        <ChevronDown aria-hidden="true" size={18} />
      </button>
      <div id={`${id}-diagram`} className={expanded ? 'mt-4 min-w-0' : 'mt-4 hidden min-w-0 md:block'}>
        {(desktop || expanded) && (
          error ? <p role="alert" className="text-sm text-danger" title={error}>{loadError}</p> :
            source ? (
              <Suspense fallback={<div aria-busy="true" className="min-h-8" />}>
                <MermaidFlowchart chart={source} title={title} renderError={renderError} />
              </Suspense>
            ) : <div aria-busy="true" className="min-h-8" />
        )}
      </div>
    </div>
  );
}
