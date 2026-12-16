import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';
import { EVENT_TYPES } from '../engine/events';
import AlgorithmDetailPage from '../pages/AlgorithmDetailPage';
import { useExecutionStore } from '../store/executionStore';

vi.mock('../engine/VisualizationEngine', () => ({
  default: () => <div data-testid="viz-engine">Viz Engine</div>,
}));

const SORTING_SLUGS = [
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

describe('Phase 3 Algorithms & Learning Interface', () => {
  it('all 10 sorting algorithms sort unsorted arrays accurately', () => {
    const unsorted = [34, 7, 23, 32, 5, 62];
    const expected = [5, 7, 23, 32, 34, 62];

    for (const slug of SORTING_SLUGS) {
      const cfg = ALGORITHM_REGISTRY[slug];
      expect(cfg).toBeDefined();
      const steps = cfg.generateSteps({ array: unsorted });
      expect(steps.length).toBeGreaterThan(1);
      const last = steps[steps.length - 1];
      expect(last.type).toBe(EVENT_TYPES.COMPLETE);
      expect(last.state.array).toEqual(expected);
    }
  });

  it('binary-search finds existing target and handles missing target', () => {
    const bs = ALGORITHM_REGISTRY['binary-search'];
    const foundSteps = bs.generateSteps({ array: [10, 20, 30, 40, 50], target: 40 });
    expect(foundSteps[foundSteps.length - 1].type).toBe(EVENT_TYPES.FOUND);
    expect(foundSteps[foundSteps.length - 1].state.foundIndex).toBe(3);

    const missSteps = bs.generateSteps({ array: [10, 20, 30, 40, 50], target: 99 });
    expect(missSteps[missSteps.length - 1].type).toBe(EVENT_TYPES.COMPLETE);
  });

  it('kadane-algorithm handles all-negative arrays correctly', () => {
    const kadane = ALGORITHM_REGISTRY['kadane-algorithm'];
    const steps = kadane.generateSteps({ array: [-8, -3, -6, -2, -5] });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toContain('-2');
  });

  it('renders AlgorithmDetailPage with C++ default code and validates invalid custom input', () => {
    useExecutionStore.getState().setRenderMode('2d');
    render(
      <MemoryRouter initialEntries={['/algorithms/quick-sort']}>
        <Routes>
          <Route path="/algorithms/:slug" element={<AlgorithmDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Quick Sort' })).toBeInTheDocument();
    expect(screen.getByText(/void quickSort/i)).toBeInTheDocument();

    const input = screen.getByLabelText(/Custom Array/i);
    fireEvent.change(input, { target: { value: '10, abc, 5' } });
    fireEvent.click(screen.getByRole('button', { name: /^Run$/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/valid integers/i);
  });
});
