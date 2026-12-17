import { useEffect, useState } from 'react';
import { AlertCircle, Play, Shuffle } from 'lucide-react';
import GraphEditorPanel from './GraphEditorPanel';

export default function InputControlPanel({ config, onApplyInput }) {
  const [nText, setNText] = useState(String(config?.defaultInput?.n ?? 4));
  const [arrayText, setArrayText] = useState(
    (config?.defaultInput?.array || []).join(', ')
  );
  const [paramText, setParamText] = useState(
    config?.inputMode === 'array-target'
      ? String(config?.defaultInput?.target ?? '')
      : config?.inputMode === 'array-k'
      ? String(config?.defaultInput?.k ?? '')
      : ''
  );
  const [error, setError] = useState('');

  useEffect(() => {
    setNText(String(config?.defaultInput?.n ?? 4));
    setArrayText((config?.defaultInput?.array || []).join(', '));
    setParamText(
      config?.inputMode === 'array-target'
        ? String(config?.defaultInput?.target ?? '')
        : config?.inputMode === 'array-k'
        ? String(config?.defaultInput?.k ?? '')
        : ''
    );
    setError('');
  }, [config]);

  if (config?.inputMode === 'graph') {
    return <GraphEditorPanel config={config} onApplyInput={onApplyInput} />;
  }

  if (config?.inputMode === 'preset') {
    return null;
  }

  if (config?.inputMode === 'n-param') {
    const handleNSubmit = (e) => {
      e.preventDefault();
      const nVal = Math.max(1, Math.min(12, Number(nText) || 4));
      setNText(String(nVal));
      onApplyInput({ n: nVal });
    };
    return (
      <form onSubmit={handleNSubmit} className="glass-panel rounded-2xl p-4 flex flex-wrap items-end gap-3">
        <div className="w-44">
          <label htmlFor="scalar-n" className="block text-xs font-medium text-slate-300 mb-1">
            Parameter N
          </label>
          <input
            id="scalar-n"
            type="number"
            min={1}
            max={12}
            value={nText}
            onChange={(e) => setNText(e.target.value)}
            className="input-field font-mono text-sm py-2"
          />
        </div>
        <button type="submit" className="btn-primary py-2 px-4">
          <Play className="w-4 h-4" />
          Run
        </button>
      </form>
    );
  }

  const parseAndApply = (e) => {
    e.preventDefault();
    setError('');

    const parts = arrayText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (parts.length < 2) {
      setError('Please enter at least 2 comma-separated integers.');
      return;
    }
    if (parts.length > 18) {
      setError('Please enter at most 18 elements for clear 3D visualization.');
      return;
    }

    const parsed = parts.map(Number);
    if (parsed.some((n) => !Number.isFinite(n) || !Number.isInteger(n))) {
      setError('All array elements must be valid integers.');
      return;
    }

    if (
      (config.slug === 'counting-sort' || config.slug === 'radix-sort') &&
      parsed.some((n) => n < 0)
    ) {
      setError(`${config.title} requires non-negative integers (≥ 0).`);
      return;
    }

    const payload = { array: parsed };
    if (config.inputMode === 'array-target') {
      const target = Number(paramText);
      if (!Number.isInteger(target)) {
        setError('Target must be a valid integer.');
        return;
      }
      payload.target = target;
    } else if (config.inputMode === 'array-k') {
      const k = Number(paramText);
      if (!Number.isInteger(k) || k < 1) {
        setError('Parameter k must be a positive integer (≥ 1).');
        return;
      }
      payload.k = k;
    }

    onApplyInput(payload);
  };

  const handleRandom = () => {
    setError('');
    const len = 8;
    const isKadane = config.slug === 'kadane-algorithm';
    const arr = Array.from({ length: len }, () =>
      isKadane ? Math.floor(Math.random() * 25) - 10 : Math.floor(Math.random() * 85) + 5
    );
    setArrayText(arr.join(', '));

    const payload = { array: arr };
    if (config.inputMode === 'array-target') {
      const target = arr[Math.floor(Math.random() * arr.length)];
      setParamText(String(target));
      payload.target = target;
    } else if (config.inputMode === 'array-k') {
      const k = 3;
      setParamText(String(k));
      payload.k = k;
    }
    onApplyInput(payload);
  };

  return (
    <form onSubmit={parseAndApply} className="glass-panel rounded-2xl p-4 space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[220px]">
          <label htmlFor="custom-array" className="block text-xs font-medium text-slate-300 mb-1">
            Custom Array (comma-separated integers)
          </label>
          <input
            id="custom-array"
            type="text"
            value={arrayText}
            onChange={(e) => setArrayText(e.target.value)}
            className="input-field font-mono text-sm py-2"
            placeholder="e.g. 42, 18, 65, 29, 54"
          />
        </div>

        {config.inputMode !== 'array-only' && (
          <div className="w-36">
            <label htmlFor="custom-param" className="block text-xs font-medium text-slate-300 mb-1">
              {config.inputMode === 'array-target' ? 'Target Value' : 'Window / Days (k)'}
            </label>
            <input
              id="custom-param"
              type="number"
              value={paramText}
              onChange={(e) => setParamText(e.target.value)}
              className="input-field font-mono text-sm py-2"
            />
          </div>
        )}

        <div className="flex items-center gap-2">
          <button type="submit" className="btn-primary py-2 px-4">
            <Play className="w-4 h-4" />
            Run
          </button>
          <button type="button" onClick={handleRandom} className="btn-secondary py-2 px-3.5">
            <Shuffle className="w-4 h-4" />
            Random
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </form>
  );
}
