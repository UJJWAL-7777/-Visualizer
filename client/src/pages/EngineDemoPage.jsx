import { useEffect, useState } from 'react';
import AppLayout from '../components/layout/AppLayout';
import VisualizationEngine from '../engine/VisualizationEngine';
import ExecutionControls from '../engine/ExecutionControls';
import { createStepSnapshot, EVENT_TYPES } from '../engine/events';
import { useExecutionStore } from '../store/executionStore';

const DEMOS = {
  sorting: {
    label: 'SortingRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.INIT,
        description: 'Initial unsorted array [42, 18, 65, 29, 54].',
        state: { array: [42, 18, 65, 29, 54], sortedIndices: [] },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.COMPARE,
        description: 'Compare index 0 (42) and index 1 (18).',
        activeIds: [0, 1],
        pointers: { i: 0, j: 1 },
        state: { array: [42, 18, 65, 29, 54], sortedIndices: [] },
      }),
      createStepSnapshot({
        stepIndex: 2,
        type: EVENT_TYPES.SWAP,
        description: 'Swap 42 and 18 because 42 > 18.',
        activeIds: [0, 1],
        pointers: { i: 0, j: 1 },
        state: { array: [18, 42, 65, 29, 54], sortedIndices: [] },
      }),
      createStepSnapshot({
        stepIndex: 3,
        type: EVENT_TYPES.COMPLETE,
        description: 'Last element 65 is in its final sorted position.',
        state: { array: [18, 29, 42, 54, 65], sortedIndices: [0, 1, 2, 3, 4] },
      }),
    ],
  },
  array: {
    label: 'ArrayRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.COMPARE,
        description: 'Binary Search: check middle index 2 (value 30) for target 40.',
        activeIds: [2],
        pointers: { low: 0, mid: 2, high: 4 },
        state: { array: [10, 20, 30, 40, 50], eliminated: [] },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.ELIMINATE,
        description: 'Target 40 > 30, eliminate left half [0..2].',
        activeIds: [3],
        pointers: { low: 3, mid: 3, high: 4 },
        state: { array: [10, 20, 30, 40, 50], eliminated: [0, 1, 2] },
      }),
      createStepSnapshot({
        stepIndex: 2,
        type: EVENT_TYPES.FOUND,
        description: 'Found target 40 at index 3!',
        activeIds: [3],
        pointers: { mid: 3 },
        state: { array: [10, 20, 30, 40, 50], eliminated: [0, 1, 2], foundIndex: 3 },
      }),
    ],
  },
  'linked-list': {
    label: 'LinkedListRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.TRAVERSE,
        description: 'Start at head node (10).',
        activeIds: ['n1'],
        pointers: { head: 'n1', curr: 'n1' },
        state: {
          nodes: [
            { id: 'n1', value: 10, nextId: 'n2' },
            { id: 'n2', value: 20, nextId: 'n3' },
            { id: 'n3', value: 30, nextId: null },
          ],
        },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.VISIT,
        description: 'Advance curr pointer to node (20).',
        activeIds: ['n1', 'n2'],
        pointers: { head: 'n1', curr: 'n2' },
        state: {
          nodes: [
            { id: 'n1', value: 10, nextId: 'n2' },
            { id: 'n2', value: 20, nextId: 'n3' },
            { id: 'n3', value: 30, nextId: null },
          ],
        },
      }),
    ],
  },
  'stack-queue': {
    label: 'StackQueueRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.PUSH,
        description: 'Push 10 and 20 onto the stack.',
        activeIds: [1],
        pointers: { top: 1 },
        state: { mode: 'stack', items: [10, 20] },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.PUSH,
        description: 'Push 30 onto the top of the stack.',
        activeIds: [2],
        pointers: { top: 2 },
        state: { mode: 'stack', items: [10, 20, 30] },
      }),
      createStepSnapshot({
        stepIndex: 2,
        type: EVENT_TYPES.POP,
        description: 'Pop 30 from the top of the stack.',
        activeIds: [1],
        pointers: { top: 1 },
        state: { mode: 'stack', items: [10, 20] },
      }),
    ],
  },
  tree: {
    label: 'TreeRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.VISIT,
        description: 'Visit root node 50.',
        activeIds: ['t1'],
        state: {
          nodes: [
            { id: 't1', value: 50, leftId: 't2', rightId: 't3' },
            { id: 't2', value: 30, leftId: null, rightId: null },
            { id: 't3', value: 70, leftId: null, rightId: null },
          ],
          visitedIds: ['t1'],
        },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.TRAVERSE,
        description: 'Traverse left child 30.',
        activeIds: ['t1', 't2'],
        state: {
          nodes: [
            { id: 't1', value: 50, leftId: 't2', rightId: 't3' },
            { id: 't2', value: 30, leftId: null, rightId: null },
            { id: 't3', value: 70, leftId: null, rightId: null },
          ],
          visitedIds: ['t1', 't2'],
        },
      }),
    ],
  },
  graph: {
    label: 'GraphRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.VISIT,
        description: 'Start Dijkstra from node A (dist = 0).',
        activeIds: ['A'],
        state: {
          nodes: [
            { id: 'A', label: 'A', subLabel: 'd=0', x: -2.2, y: 0.6 },
            { id: 'B', label: 'B', subLabel: 'd=∞', x: 0, y: 1.5 },
            { id: 'C', label: 'C', subLabel: 'd=∞', x: 2.2, y: 0.2 },
          ],
          edges: [
            { id: 'A-B', from: 'A', to: 'B', weight: 4, directed: true },
            { id: 'B-C', from: 'B', to: 'C', weight: 3, directed: true },
            { id: 'A-C', from: 'A', to: 'C', weight: 9, directed: true },
          ],
          visitedIds: ['A'],
        },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.RELAX,
        description: 'Relax edge A → B (d[B] = 4).',
        activeIds: ['B'],
        secondaryIds: ['A-B'],
        state: {
          nodes: [
            { id: 'A', label: 'A', subLabel: 'd=0', x: -2.2, y: 0.6 },
            { id: 'B', label: 'B', subLabel: 'd=4', x: 0, y: 1.5 },
            { id: 'C', label: 'C', subLabel: 'd=∞', x: 2.2, y: 0.2 },
          ],
          edges: [
            { id: 'A-B', from: 'A', to: 'B', weight: 4, directed: true },
            { id: 'B-C', from: 'B', to: 'C', weight: 3, directed: true },
            { id: 'A-C', from: 'A', to: 'C', weight: 9, directed: true },
          ],
          visitedIds: ['A', 'B'],
        },
      }),
    ],
  },
  'dp-grid': {
    label: 'DPGridRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.INSERT,
        description: 'Initialize base row and column.',
        activeIds: ['0-0', '0-1', '1-0'],
        state: {
          grid: [
            [0, 0, 0],
            [0, null, null],
            [0, null, null],
          ],
        },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.FOUND,
        description: 'Compute cell (1, 1) from top/left dependencies.',
        activeIds: ['1-1'],
        secondaryIds: ['0-1', '1-0'],
        state: {
          grid: [
            [0, 0, 0],
            [0, 3, null],
            [0, null, null],
          ],
        },
      }),
    ],
  },
  'recursion-tree': {
    label: 'RecursionTreeRenderer',
    steps: [
      createStepSnapshot({
        stepIndex: 0,
        type: EVENT_TYPES.VISIT,
        description: 'Call fib(3), branching into fib(2) and fib(1).',
        activeIds: ['r1'],
        state: {
          calls: [
            { id: 'r1', label: 'fib(3)', parentId: null },
            { id: 'r2', label: 'fib(2)', parentId: 'r1' },
            { id: 'r3', label: 'fib(1)', parentId: 'r1', result: 1, status: 'found' },
          ],
        },
      }),
      createStepSnapshot({
        stepIndex: 1,
        type: EVENT_TYPES.BACKTRACK,
        description: 'Backtrack result fib(3) = 2.',
        activeIds: ['r1'],
        state: {
          calls: [
            { id: 'r1', label: 'fib(3)', parentId: null, result: 2, status: 'found' },
            { id: 'r2', label: 'fib(2)', parentId: 'r1', result: 1, status: 'found' },
            { id: 'r3', label: 'fib(1)', parentId: 'r1', result: 1, status: 'found' },
          ],
        },
      }),
    ],
  },
};

export default function EngineDemoPage() {
  const [selectedRenderer, setSelectedRenderer] = useState('sorting');
  const loadTimeline = useExecutionStore((s) => s.loadTimeline);

  useEffect(() => {
    const demo = DEMOS[selectedRenderer];
    loadTimeline(demo.steps, { rendererType: selectedRenderer, title: demo.label });
  }, [selectedRenderer, loadTimeline]);

  return (
    <AppLayout>
      <div className="max-w-[1280px] mx-auto w-full px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
              Phase 2 • Core 3D Engine
            </span>
            <h1 className="font-display text-3xl font-bold text-white mt-1">
              Event-Driven 3D Visualization Sandbox
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Test all 8 specialized 3D renderers, deterministic step scrubbing, speed controls, and 2D fallback.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.entries(DEMOS).map(([key, demo]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedRenderer(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all border ${
                selectedRenderer === key
                  ? 'bg-blue-500/20 text-white border-blue-500/50'
                  : 'bg-slate-900/60 text-slate-300 border-slate-800 hover:border-slate-700'
              }`}
            >
              {demo.label}
            </button>
          ))}
        </div>

        <VisualizationEngine heightClass="h-[440px]" />
        <ExecutionControls />
      </div>
    </AppLayout>
  );
}
