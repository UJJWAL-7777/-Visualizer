import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useExecutionStore } from '../store/executionStore';
import { createStepSnapshot, EVENT_TYPES } from '../engine/events';
import ExecutionControls from '../engine/ExecutionControls';
import Fallback2DRenderer from '../engine/renderers/Fallback2DRenderer';

const SAMPLE_STEPS = [
  createStepSnapshot({
    stepIndex: 0,
    type: EVENT_TYPES.INIT,
    description: 'Step 1 initial',
    state: { array: [3, 1, 2], sortedIndices: [] },
  }),
  createStepSnapshot({
    stepIndex: 1,
    type: EVENT_TYPES.COMPARE,
    description: 'Step 2 compare',
    activeIds: [0, 1],
    state: { array: [3, 1, 2], sortedIndices: [] },
  }),
  createStepSnapshot({
    stepIndex: 2,
    type: EVENT_TYPES.COMPLETE,
    description: 'Step 3 complete',
    state: { array: [1, 2, 3], sortedIndices: [0, 1, 2] },
  }),
];

describe('Phase 2 Execution Engine', () => {
  beforeEach(() => {
    useExecutionStore.getState().loadTimeline(SAMPLE_STEPS, {
      rendererType: 'sorting',
      title: 'Test Sort',
    });
    useExecutionStore.getState().setRenderMode('2d');
  });

  it('deterministically steps forward, backward, jumps, and restarts without corrupting snapshots', () => {
    const store = useExecutionStore.getState();
    expect(useExecutionStore.getState().currentStepIndex).toBe(0);

    store.nextStep();
    expect(useExecutionStore.getState().currentStepIndex).toBe(1);
    expect(useExecutionStore.getState().steps[1].activeIds).toEqual([0, 1]);

    store.nextStep();
    expect(useExecutionStore.getState().currentStepIndex).toBe(2);

    store.prevStep();
    expect(useExecutionStore.getState().currentStepIndex).toBe(1);
    expect(useExecutionStore.getState().steps[1].state.array).toEqual([3, 1, 2]);

    store.goToStep(2);
    expect(useExecutionStore.getState().currentStepIndex).toBe(2);

    store.restart();
    expect(useExecutionStore.getState().currentStepIndex).toBe(0);
  });

  it('renders ExecutionControls and updates step on Next/Prev clicks', () => {
    render(<ExecutionControls />);
    expect(screen.getByText('Step 1 initial')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Next step/i }));
    expect(screen.getByText('Step 2 compare')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Previous step/i }));
    expect(screen.getByText('Step 1 initial')).toBeInTheDocument();
  });

  it('renders Fallback2DRenderer for sorting and dp-grid', () => {
    const { rerender } = render(
      <Fallback2DRenderer rendererType="sorting" step={SAMPLE_STEPS[0]} />
    );
    expect(screen.getByText('3')).toBeInTheDocument();

    const dpStep = createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.FOUND,
      activeIds: ['0-1'],
      state: { grid: [[1, 5]] },
    });
    rerender(<Fallback2DRenderer rendererType="dp-grid" step={dpStep} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });
});
