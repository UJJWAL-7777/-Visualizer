import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, Clock, Lightbulb, AlertTriangle } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';
import VisualizationEngine from '../engine/VisualizationEngine';
import ExecutionControls from '../engine/ExecutionControls';
import CodeSyncPanel from '../components/visualizer/CodeSyncPanel';
import InputControlPanel from '../components/visualizer/InputControlPanel';
import { getAlgorithmConfig } from '../algorithms/registry';
import { useExecutionStore } from '../store/executionStore';
import { useAuthStore } from '../store/authStore';
import { userProgressService } from '../services/userProgressService';

export default function AlgorithmDetailPage() {
  const { slug } = useParams();
  const config = getAlgorithmConfig(slug);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const loadTimeline = useExecutionStore((s) => s.loadTimeline);
  const steps = useExecutionStore((s) => s.steps);
  const currentStepIndex = useExecutionStore((s) => s.currentStepIndex);
  const currentStep = steps[currentStepIndex] || null;

  const runAlgorithm = useCallback(
    (input) => {
      if (!config) return;
      const generated = config.generateSteps(input);
      loadTimeline(generated, {
        rendererType: config.rendererType,
        title: config.title,
      });
    },
    [config, loadTimeline]
  );

  useEffect(() => {
    if (config) {
      runAlgorithm(config.defaultInput);
    }
  }, [config, runAlgorithm]);

  useEffect(() => {
    if (!config || !isAuthenticated) {
      setIsBookmarked(false);
      setIsCompleted(false);
      return;
    }

    userProgressService
      .recordProgress({ slug: config.slug, progressPercentage: 30, stepsViewed: 1 })
      .catch(() => {});

    userProgressService
      .getDashboard()
      .then((data) => {
        setIsBookmarked(
          (data.bookmarks || []).some((b) => b.algorithmId?.slug === config.slug)
        );
        setIsCompleted(
          (data.recentlyExplored || []).some(
            (p) => p.algorithmId?.slug === config.slug && p.completionStatus === 'completed'
          )
        );
      })
      .catch(() => {});
  }, [config, isAuthenticated]);

  const handleToggleBookmark = async () => {
    if (!isAuthenticated || !config) return;
    try {
      if (isBookmarked) {
        await userProgressService.removeBookmark(config.slug);
        setIsBookmarked(false);
      } else {
        await userProgressService.addBookmark(config.slug);
        setIsBookmarked(true);
      }
    } catch {
      // ignore transient network errors
    }
  };

  const handleMarkCompleted = async () => {
    if (!isAuthenticated || !config) return;
    try {
      await userProgressService.recordProgress({
        slug: config.slug,
        progressPercentage: 100,
        completionStatus: 'completed',
        stepsViewed: steps.length,
      });
      setIsCompleted(true);
    } catch {
      // ignore transient network errors
    }
  };

  if (!config) {
    return (
      <AppLayout defaultSidebarOpen>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-white">Visualizer Coming Soon</h1>
          <p className="text-slate-400">
            The interactive 3D visualizer for <span className="font-mono text-slate-200">{slug}</span> is scheduled for an upcoming phase.
          </p>
          <Link to="/algorithms" className="btn-primary inline-flex">
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout defaultSidebarOpen>
      <div className="max-w-[1360px] mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/algorithms"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-2 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Algorithms
            </Link>
            <h1 className="font-display text-3xl font-bold text-white">{config.title}</h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl">{config.definition}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAuthenticated && (
              <>
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  className={`btn-secondary py-1.5 px-3 text-xs ${
                    isBookmarked ? 'border-teal-500 text-teal-600 dark:text-teal-300' : ''
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </button>
                <button
                  type="button"
                  onClick={handleMarkCompleted}
                  className={`btn-secondary py-1.5 px-3 text-xs ${
                    isCompleted ? 'border-emerald-500 text-emerald-600 dark:text-emerald-300' : ''
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isCompleted ? 'Completed' : 'Mark Complete'}
                </button>
              </>
            )}
            <span className="px-3 py-1 rounded-lg text-xs font-medium bg-blue-500/15 text-blue-300 border border-blue-500/30">
              {config.category}
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700">
              {config.difficulty}
            </span>
          </div>
        </div>

        <InputControlPanel config={config} onApplyInput={runAlgorithm} />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7 space-y-4">
            <VisualizationEngine heightClass="h-[400px]" />
            <ExecutionControls />

            <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="text-slate-300">
                <span className="text-slate-500 mr-1.5">Step Explanation:</span>
                {currentStep?.description}
              </div>
              <div className="flex items-center gap-4 text-slate-400">
                <span>Comparisons: {currentStep?.metrics?.comparisons ?? 0}</span>
                <span>Swaps: {currentStep?.metrics?.swaps ?? 0}</span>
                <span>Ops: {currentStep?.metrics?.operations ?? 0}</span>
              </div>
            </div>
          </div>

          <div className="xl:col-span-5 space-y-4">
            <CodeSyncPanel code={config.code} activeLine={currentStep?.codeLine ?? null} />

            <div className="glass-card p-5 space-y-3">
              <h2 className="font-display text-base font-semibold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                Complexity Analysis
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-slate-500">Best</div>
                  <div className="text-emerald-300 mt-0.5">{config.complexity.timeBest}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-slate-500">Average</div>
                  <div className="text-blue-300 mt-0.5">{config.complexity.timeAverage}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-slate-500">Worst</div>
                  <div className="text-violet-300 mt-0.5">{config.complexity.timeWorst}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-slate-500">Space</div>
                  <div className="text-slate-200 mt-0.5">{config.complexity.space}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="glass-card p-5 space-y-2">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              Real-World Use Cases
            </h3>
            <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
              {config.useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="pt-2 text-xs text-slate-400">
              <span className="font-semibold text-slate-300">Prerequisites:</span>{' '}
              {config.prerequisites.join(', ')}
            </div>
          </div>

          <div className="glass-card p-5 space-y-2">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Advantages & Disadvantages
            </h3>
            <div className="text-sm text-emerald-300/90 space-y-1">
              {config.advantages.map((a) => (
                <div key={a}>+ {a}</div>
              ))}
            </div>
            <div className="text-sm text-rose-300/90 space-y-1 pt-1">
              {config.disadvantages.map((d) => (
                <div key={d}>- {d}</div>
              ))}
            </div>
          </div>

          <div className="glass-card p-5 space-y-3">
            <h3 className="font-display font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              Common Mistakes & Related
            </h3>
            <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
              {config.commonMistakes.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-1">
              {config.related.map((relSlug) => (
                <Link
                  key={relSlug}
                  to={`/algorithms/${relSlug}`}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-blue-500/20 text-blue-300 border border-slate-700 transition-colors"
                >
                  {relSlug}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
