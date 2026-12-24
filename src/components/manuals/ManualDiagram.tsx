import { ManualDiagramNode, ManualDiagramSpec } from '../../types/manual';

const TONE_CLASSES: Record<NonNullable<ManualDiagramNode['tone']>, string> = {
  default: 'border-slate-300 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100',
  primary: 'border-blue-300 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-100',
  accent: 'border-indigo-300 bg-indigo-50 text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-100',
  success: 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-100',
  warning: 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-100',
};

export function ManualDiagram({ spec }: { spec: ManualDiagramSpec }) {
  return (
    <figure className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {spec.title}
      </div>

      {spec.layout === 'flow' ? (
        <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
          {spec.nodes.map((node, idx) => (
            <div key={node.id} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
              <div
                className={`w-full rounded-lg border px-3 py-3 text-center ${
                  TONE_CLASSES[node.tone ?? 'default']
                }`}
              >
                <div className="text-xs font-bold">{node.label}</div>
                {node.sublabel && (
                  <div className="mt-1 text-[11px] leading-snug opacity-85">{node.sublabel}</div>
                )}
              </div>
              {idx < spec.nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-sm font-bold text-slate-400 md:rotate-0 rotate-90"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {spec.nodes.map((node) => (
            <div
              key={node.id}
              className={`rounded-lg border px-4 py-3 ${TONE_CLASSES[node.tone ?? 'default']}`}
            >
              <div className="text-xs font-bold">{node.label}</div>
              {node.sublabel && (
                <div className="mt-0.5 text-[11px] opacity-85">{node.sublabel}</div>
              )}
            </div>
          ))}
        </div>
      )}

      <figcaption className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        {spec.caption}
      </figcaption>
    </figure>
  );
}
