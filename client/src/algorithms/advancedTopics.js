import { createStepSnapshot, EVENT_TYPES } from '../engine/events';
import { unionFindSteps } from './graphs';

export function disjointSetUnionSteps(input) {
  return unionFindSteps(input);
}

export function sparseTableSteps({ array = [4, 2, 7, 1, 8, 3] } = {}) {
  const arr = [...array];
  const n = arr.length;
  const K = Math.floor(Math.log2(n)) + 1;
  const st = Array.from({ length: K }, () => Array(n).fill('·'));
  for (let i = 0; i < n; i++) st[0][i] = arr[i];

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Build Sparse Table (O(1) RMQ) for [${arr.join(', ')}].`,
      state: { grid: st.map((r) => [...r]) },
    }),
  ];

  let ops = 0;
  for (let k = 1; k < K; k++) {
    for (let i = 0; i + (1 << k) <= n; i++) {
      ops += 1;
      st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 5,
          description: `st[${k}][${i}] = min(${st[k - 1][i]}, ${st[k - 1][i + (1 << (k - 1))]}) = ${st[k][i]}.`,
          activeIds: [`${k}-${i}`],
          state: { grid: st.map((r) => [...r]) },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: `RMQ[1..4] answered in O(1): min(st[2][1], st[2][1]) = ${Math.min(...arr.slice(1, 5))}.`,
      state: { grid: st.map((r) => [...r]) },
      metrics: { comparisons: ops + 1, swaps: 0, operations: ops + 1 },
    })
  );
  return steps;
}

export function lcaSteps() {
  const nodes = [
    { id: '1', value: 1, leftId: '2', rightId: '3', subLabel: 'depth=0' },
    { id: '2', value: 2, leftId: '4', rightId: '5', subLabel: 'depth=1' },
    { id: '3', value: 3, leftId: null, rightId: null, subLabel: 'depth=1' },
    { id: '4', value: 4, leftId: null, rightId: null, subLabel: 'u (d=2)' },
    { id: '5', value: 5, leftId: null, rightId: null, subLabel: 'v (d=2)' },
  ];

  return [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Find Lowest Common Ancestor (LCA) of u = 4 and v = 5.',
      activeIds: ['4', '5'],
      state: { nodes, visitedIds: [] },
    }),
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.TRAVERSE,
      codeLine: 4,
      description: 'Lift u=4 and v=5 up by 2^k binary lifting jumps.',
      activeIds: ['2'],
      state: { nodes, visitedIds: ['4', '5', '2'] },
      metrics: { comparisons: 2, swaps: 0, operations: 2 },
    }),
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.FOUND,
      codeLine: 6,
      description: 'LCA(4, 5) = node 2!',
      activeIds: ['2'],
      state: { nodes, visitedIds: ['4', '5', '2'] },
      metrics: { comparisons: 3, swaps: 0, operations: 3 },
    }),
  ];
}

export function hldSteps() {
  const nodes = [
    { id: '1', value: 1, leftId: '2', rightId: '3', subLabel: 'heavy' },
    { id: '2', value: 2, leftId: '4', rightId: null, subLabel: 'heavy' },
    { id: '3', value: 3, leftId: null, rightId: null, subLabel: 'light' },
    { id: '4', value: 4, leftId: null, rightId: null, subLabel: 'heavy' },
  ];

  return [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Heavy-Light Decomposition: mark heaviest child edge at each node.',
      state: { nodes, visitedIds: [] },
    }),
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.TRAVERSE,
      codeLine: 4,
      description: 'Decompose heavy chain 1 → 2 → 4 into contiguous Segment Tree range.',
      activeIds: ['1', '2', '4'],
      state: { nodes, visitedIds: ['1', '2', '4'] },
      metrics: { comparisons: 3, swaps: 0, operations: 3 },
    }),
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 7,
      description: 'Path query answered in O(log² n) across O(log n) heavy chains.',
      state: { nodes, visitedIds: ['1', '2', '4'] },
      metrics: { comparisons: 4, swaps: 0, operations: 4 },
    }),
  ];
}
