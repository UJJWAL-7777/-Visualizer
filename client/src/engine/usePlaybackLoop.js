import { useEffect } from 'react';
import { useExecutionStore } from '../store/executionStore';

export function usePlaybackLoop(baseIntervalMs = 700) {
  const isPlaying = useExecutionStore((s) => s.isPlaying);
  const speed = useExecutionStore((s) => s.speed);
  const nextStep = useExecutionStore((s) => s.nextStep);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const interval = Math.max(100, Math.round(baseIntervalMs / speed));
    const id = setInterval(() => {
      nextStep();
    }, interval);
    return () => clearInterval(id);
  }, [isPlaying, speed, baseIntervalMs, nextStep]);
}
