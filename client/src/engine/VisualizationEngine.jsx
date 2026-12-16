import { lazy, Suspense } from 'react';
import { useExecutionStore } from '../store/executionStore';
import Fallback2DRenderer from './renderers/Fallback2DRenderer';

const VisualizationCanvas = lazy(() => import('./primitives/VisualizationCanvas'));
const ArrayRenderer = lazy(() => import('./renderers/ArrayRenderer'));
const SortingRenderer = lazy(() => import('./renderers/SortingRenderer'));
const LinkedListRenderer = lazy(() => import('./renderers/LinkedListRenderer'));
const StackQueueRenderer = lazy(() => import('./renderers/StackQueueRenderer'));
const TreeRenderer = lazy(() => import('./renderers/TreeRenderer'));
const GraphRenderer = lazy(() => import('./renderers/GraphRenderer'));
const DPGridRenderer = lazy(() => import('./renderers/DPGridRenderer'));
const RecursionTreeRenderer = lazy(() => import('./renderers/RecursionTreeRenderer'));

const RENDERER_MAP = {
  array: ArrayRenderer,
  sorting: SortingRenderer,
  'linked-list': LinkedListRenderer,
  'stack-queue': StackQueueRenderer,
  tree: TreeRenderer,
  graph: GraphRenderer,
  'dp-grid': DPGridRenderer,
  'recursion-tree': RecursionTreeRenderer,
};

export default function VisualizationEngine({ heightClass = 'h-[420px]' }) {
  const steps = useExecutionStore((s) => s.steps);
  const currentStepIndex = useExecutionStore((s) => s.currentStepIndex);
  const renderMode = useExecutionStore((s) => s.renderMode);
  const quality = useExecutionStore((s) => s.quality);
  const rendererType = useExecutionStore((s) => s.rendererType);

  const currentStep = steps[currentStepIndex] || null;
  const ActiveRenderer = RENDERER_MAP[rendererType] || SortingRenderer;
  const fallback2D = <Fallback2DRenderer rendererType={rendererType} step={currentStep} />;

  return (
    <div
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden bg-space-950 border border-slate-800/80`}
    >
      {renderMode === '2d' ? (
        fallback2D
      ) : (
        <Suspense fallback={fallback2D}>
          <VisualizationCanvas quality={quality} fallback={fallback2D}>
            {currentStep && <ActiveRenderer step={currentStep} />}
          </VisualizationCanvas>
        </Suspense>
      )}

      {currentStep && (
        <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900/85 border border-slate-700/70 text-slate-200 uppercase">
            {currentStep.type}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-900/85 border border-slate-700/70 text-slate-300">
            Step {currentStepIndex + 1} / {steps.length}
          </span>
        </div>
      )}
    </div>
  );
}
