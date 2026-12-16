import { getEventColor } from '../events';

export default function Fallback2DRenderer({ rendererType, step }) {
  if (!step) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400 text-sm">
        No execution steps loaded.
      </div>
    );
  }

  const activeIds = step.activeIds || [];
  const pointers = step.pointers || {};

  if (rendererType === 'sorting' || rendererType === 'array') {
    const array = step.state?.array || [];
    const maxVal = Math.max(10, ...array);
    const sortedIndices = step.state?.sortedIndices || [];
    const eliminated = step.state?.eliminated || [];

    return (
      <div className="h-full flex flex-col justify-end p-6 gap-4">
        <div className="flex items-end justify-center gap-2 flex-1">
          {array.map((val, idx) => {
            const isEliminated = eliminated.includes(idx);
            let state = 'default';
            if (activeIds.includes(idx)) state = step.type;
            else if (sortedIndices.includes(idx)) state = 'sorted';
            const color = isEliminated ? '#334155' : getEventColor(state);

            return (
              <div key={idx} className="flex flex-col items-center gap-1 flex-1 max-w-[44px]">
                <span className="text-xs font-mono text-slate-200">{val}</span>
                <div
                  className="w-full rounded-t-md transition-all duration-200"
                  style={{
                    height:
                      rendererType === 'array'
                        ? '48px'
                        : `${Math.max(24, Math.round((val / maxVal) * 200))}px`,
                    backgroundColor: color,
                    opacity: isEliminated ? 0.4 : 1,
                  }}
                />
                <span className="text-[11px] font-mono text-slate-400">[{idx}]</span>
              </div>
            );
          })}
        </div>

        {Object.keys(pointers).length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {Object.entries(pointers).map(([k, v]) => (
              <span
                key={k}
                className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-xs font-mono text-sky-300"
              >
                {k}: {String(v)}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (rendererType === 'dp-grid') {
    const grid = step.state?.grid || [];
    return (
      <div className="h-full flex items-center justify-center p-4 overflow-auto">
        <div className="inline-grid gap-1.5">
          {grid.map((row, r) => (
            <div key={r} className="flex gap-1.5">
              {row.map((val, c) => {
                const id = `${r}-${c}`;
                const isActive = activeIds.includes(id);
                return (
                  <div
                    key={id}
                    className="w-11 h-11 rounded-lg border border-slate-700 flex items-center justify-center font-mono text-sm text-white transition-colors"
                    style={{
                      backgroundColor: isActive ? getEventColor(step.type) : '#0f172a',
                    }}
                  >
                    {val ?? '·'}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (rendererType === 'stack-queue') {
    const items = step.state?.items || [];
    const mode = step.state?.mode || 'stack';
    return (
      <div
        className={`h-full flex items-center justify-center p-6 gap-2 ${
          mode === 'stack' ? 'flex-col-reverse' : 'flex-row'
        }`}
      >
        {items.map((item, idx) => (
          <div
            key={`${idx}-${item}`}
            className="px-4 py-2 rounded-lg border border-slate-700 font-mono text-sm text-white"
            style={{
              backgroundColor: activeIds.includes(idx) ? getEventColor(step.type) : '#1e293b',
            }}
          >
            {item}
          </div>
        ))}
      </div>
    );
  }

  // Generic 2D node/list/tree/graph/recursion summary view
  const nodes = step.state?.nodes || step.state?.calls || [];
  return (
    <div className="h-full flex flex-wrap items-center justify-center gap-3 p-6 overflow-auto">
      {nodes.map((n) => {
        const isActive = activeIds.includes(n.id);
        return (
          <div
            key={n.id}
            className="px-4 py-3 rounded-xl border border-slate-700 text-center min-w-[76px]"
            style={{
              backgroundColor: isActive ? getEventColor(step.type) : '#0f172a',
            }}
          >
            <div className="font-mono text-sm font-semibold text-white">
              {n.label ?? n.value ?? n.id}
            </div>
            {n.subLabel && <div className="text-[11px] text-slate-300 mt-0.5">{n.subLabel}</div>}
          </div>
        );
      })}
    </div>
  );
}
