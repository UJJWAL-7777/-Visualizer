import { useMemo, useState } from 'react';
import { AlertCircle, ArrowLeftRight, Clock, Cpu, Play, Shuffle } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import AppLayout from '../components/layout/AppLayout';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';

const COMPARABLE_SLUGS = [
  'bubble-sort',
  'selection-sort',
  'insertion-sort',
  'merge-sort',
  'quick-sort',
  'heap-sort',
  'counting-sort',
  'radix-sort',
  'bucket-sort',
  'shell-sort',
];

function measureAlgorithm(slug, array) {
  const cfg = ALGORITHM_REGISTRY[slug];
  const t0 = performance.now();
  const steps = cfg.generateSteps({ array: [...array] });
  const t1 = performance.now();
  const last = steps[steps.length - 1] || {};
  const metrics = last.metrics || { comparisons: 0, swaps: 0, operations: 0 };

  return {
    slug,
    title: cfg.title,
    runtimeMs: Number((t1 - t0).toFixed(3)),
    comparisons: metrics.comparisons || 0,
    swaps: metrics.swaps || 0,
    iterations: Math.max(0, steps.length - 1),
    operations: metrics.operations || 0,
    complexity: cfg.complexity,
  };
}

export default function ComparePage() {
  const [leftSlug, setLeftSlug] = useState('bubble-sort');
  const [rightSlug, setRightSlug] = useState('quick-sort');
  const [arrayText, setArrayText] = useState('64, 34, 25, 12, 22, 11, 90, 45, 72, 18');
  const [activeArray, setActiveArray] = useState([64, 34, 25, 12, 22, 11, 90, 45, 72, 18]);
  const [error, setError] = useState('');

  const handleRunCompare = (e) => {
    e.preventDefault();
    setError('');
    const parts = arrayText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length < 3 || parts.length > 50) {
      setError('Enter between 3 and 50 comma-separated non-negative integers.');
      return;
    }
    const parsed = parts.map(Number);
    if (parsed.some((n) => !Number.isInteger(n) || n < 0)) {
      setError('All elements must be non-negative integers (≥ 0).');
      return;
    }
    setActiveArray(parsed);
  };

  const handleRandom = () => {
    setError('');
    const arr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 95) + 5);
    setArrayText(arr.join(', '));
    setActiveArray(arr);
  };

  const leftStats = useMemo(() => measureAlgorithm(leftSlug, activeArray), [leftSlug, activeArray]);
  const rightStats = useMemo(() => measureAlgorithm(rightSlug, activeArray), [rightSlug, activeArray]);

  const chartData = [
    { metric: 'Comparisons', [leftStats.title]: leftStats.comparisons, [rightStats.title]: rightStats.comparisons },
    { metric: 'Swaps', [leftStats.title]: leftStats.swaps, [rightStats.title]: rightStats.swaps },
    { metric: 'Steps', [leftStats.title]: leftStats.iterations, [rightStats.title]: rightStats.iterations },
    { metric: 'Operations', [leftStats.title]: leftStats.operations, [rightStats.title]: rightStats.operations },
  ];

  return (
    <AppLayout defaultSidebarOpen>
      <div className="max-w-[1320px] mx-auto w-full px-4 sm:px-6 py-10 space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Side-by-Side Benchmarking
          </span>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-2.5">
            <ArrowLeftRight className="w-7 h-7 text-teal-500" />
            Algorithm Comparison
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Compare two sorting algorithms on the exact same input array, distinguishing theoretical Big-O complexity from measured runtime and operation counts.
          </p>
        </div>

        <form onSubmit={handleRunCompare} className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="left-algo" className="block text-xs font-medium text-slate-500 mb-1">
                Algorithm A
              </label>
              <select
                id="left-algo"
                value={leftSlug}
                onChange={(e) => setLeftSlug(e.target.value)}
                className="input-field text-sm"
              >
                {COMPARABLE_SLUGS.map((s) => (
                  <option key={s} value={s}>
                    {ALGORITHM_REGISTRY[s].title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="right-algo" className="block text-xs font-medium text-slate-500 mb-1">
                Algorithm B
              </label>
              <select
                id="right-algo"
                value={rightSlug}
                onChange={(e) => setRightSlug(e.target.value)}
                className="input-field text-sm"
              >
                {COMPARABLE_SLUGS.map((s) => (
                  <option key={s} value={s}>
                    {ALGORITHM_REGISTRY[s].title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[240px]">
              <label htmlFor="compare-array" className="block text-xs font-medium text-slate-500 mb-1">
                Shared Input Array (3–50 non-negative integers)
              </label>
              <input
                id="compare-array"
                type="text"
                value={arrayText}
                onChange={(e) => setArrayText(e.target.value)}
                className="input-field font-mono text-sm py-2"
              />
            </div>
            <button type="submit" className="btn-primary py-2.5 px-4">
              <Play className="w-4 h-4" />
              Compare
            </button>
            <button type="button" onClick={handleRandom} className="btn-secondary py-2.5 px-4">
              <Shuffle className="w-4 h-4" />
              Randomize
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 text-xs text-rose-500 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[leftStats, rightStats].map((stat, idx) => (
            <div key={stat.slug + idx} className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {stat.title}
                </h2>
                <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-300">
                  Measured: {stat.runtimeMs} ms
                </span>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Measured Execution Metrics (n = {activeArray.length})
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80">
                    <div className="text-slate-500">Comparisons</div>
                    <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {stat.comparisons}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80">
                    <div className="text-slate-500">Swaps</div>
                    <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {stat.swaps}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80">
                    <div className="text-slate-500">Iterations</div>
                    <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {stat.iterations}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80">
                    <div className="text-slate-500">Total Ops</div>
                    <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {stat.operations}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Theoretical Complexity
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Best
                    </div>
                    <div className="text-emerald-600 dark:text-emerald-300 mt-0.5">
                      {stat.complexity.timeBest}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="text-slate-500">Average</div>
                    <div className="text-teal-600 dark:text-teal-300 mt-0.5">
                      {stat.complexity.timeAverage}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="text-slate-500">Worst</div>
                    <div className="text-amber-600 dark:text-amber-300 mt-0.5">
                      {stat.complexity.timeWorst}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="text-slate-500 flex items-center gap-1">
                      <Cpu className="w-3 h-3" /> Space
                    </div>
                    <div className="text-slate-800 dark:text-slate-200 mt-0.5">
                      {stat.complexity.space}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card p-6">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Measured Operations Comparison
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.25} />
                <XAxis dataKey="metric" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip />
                <Legend />
                <Bar dataKey={leftStats.title} fill="#0d9488" radius={[6, 6, 0, 0]} />
                <Bar dataKey={rightStats.title} fill="#0284c7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
