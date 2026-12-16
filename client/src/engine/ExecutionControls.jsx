import {
  Box,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useExecutionStore } from '../store/executionStore';
import { usePlaybackLoop } from './usePlaybackLoop';

const SPEEDS = [0.5, 1, 1.5, 2, 3];

export default function ExecutionControls() {
  usePlaybackLoop(700);

  const steps = useExecutionStore((s) => s.steps);
  const currentStepIndex = useExecutionStore((s) => s.currentStepIndex);
  const isPlaying = useExecutionStore((s) => s.isPlaying);
  const speed = useExecutionStore((s) => s.speed);
  const renderMode = useExecutionStore((s) => s.renderMode);
  const quality = useExecutionStore((s) => s.quality);

  const togglePlay = useExecutionStore((s) => s.togglePlay);
  const nextStep = useExecutionStore((s) => s.nextStep);
  const prevStep = useExecutionStore((s) => s.prevStep);
  const goToStep = useExecutionStore((s) => s.goToStep);
  const restart = useExecutionStore((s) => s.restart);
  const setSpeed = useExecutionStore((s) => s.setSpeed);
  const setRenderMode = useExecutionStore((s) => s.setRenderMode);
  const setQuality = useExecutionStore((s) => s.setQuality);

  const totalSteps = steps.length;
  const currentStep = steps[currentStepIndex] || null;

  return (
    <div className="glass-panel rounded-2xl p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={restart}
            disabled={totalSteps === 0}
            aria-label="Restart"
            className="btn-secondary p-2.5"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={prevStep}
            disabled={currentStepIndex <= 0}
            aria-label="Previous step"
            className="btn-secondary p-2.5"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            disabled={totalSteps === 0}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="btn-primary px-4 py-2.5"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={nextStep}
            disabled={currentStepIndex >= totalSteps - 1}
            aria-label="Next step"
            className="btn-secondary p-2.5"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Speed</span>
            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              aria-label="Playback speed"
              className="input-field w-auto py-1.5 px-2.5 text-xs"
            >
              {SPEEDS.map((s) => (
                <option key={s} value={s}>
                  {s}x
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setRenderMode(renderMode === '3d' ? '2d' : '3d')}
            className="btn-secondary py-1.5 px-3 text-xs"
            aria-label="Toggle 3D or 2D mode"
          >
            {renderMode === '3d' ? (
              <>
                <Box className="w-3.5 h-3.5 text-blue-400" /> 3D Mode
              </>
            ) : (
              <>
                <Monitor className="w-3.5 h-3.5 text-violet-400" /> 2D Fallback
              </>
            )}
          </button>

          {renderMode === '3d' && (
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              aria-label="Render quality"
              className="input-field w-auto py-1.5 px-2.5 text-xs"
            >
              <option value="high">High DPR</option>
              <option value="medium">Med DPR</option>
              <option value="low">Low DPR</option>
            </select>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={currentStepIndex}
          onChange={(e) => goToStep(Number(e.target.value))}
          disabled={totalSteps <= 1}
          aria-label="Step timeline scrubber"
          className="w-full accent-blue-500 cursor-pointer"
        />
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{currentStep?.description || 'Ready'}</span>
          <span className="font-mono shrink-0 ml-3">
            {totalSteps > 0 ? `${currentStepIndex + 1} / ${totalSteps}` : '0 / 0'}
          </span>
        </div>
      </div>
    </div>
  );
}
