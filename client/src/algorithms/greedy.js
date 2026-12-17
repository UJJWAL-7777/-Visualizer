import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function activitySelectionSteps() {
  const activities = [
    { id: 'A1', start: 1, end: 4 },
    { id: 'A2', start: 3, end: 5 },
    { id: 'A3', start: 0, end: 6 },
    { id: 'A4', start: 5, end: 7 },
    { id: 'A5', start: 8, end: 9 },
  ];
  const sorted = [...activities].sort((a, b) => a.end - b.end);
  const selected = [];
  let lastEnd = -1;
  let comps = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Sort activities by finish time ascending.',
      state: { array: sorted.map((a) => a.end), eliminated: [] },
    }),
  ];

  sorted.forEach((act, idx) => {
    comps += 1;
    if (act.start >= lastEnd) {
      selected.push(idx);
      lastEnd = act.end;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 4,
          description: `Select ${act.id} [${act.start}..${act.end}] (start ${act.start} ≥ lastEnd).`,
          activeIds: [...selected],
          pointers: { i: idx },
          state: { array: sorted.map((a) => a.end), eliminated: [] },
          metrics: { comparisons: comps, swaps: 0, operations: comps },
        })
      );
    } else {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.ELIMINATE,
          codeLine: 5,
          description: `Skip ${act.id} [${act.start}..${act.end}] — overlaps with lastEnd = ${lastEnd}.`,
          activeIds: [...selected],
          pointers: { i: idx },
          state: { array: sorted.map((a) => a.end), eliminated: [idx] },
          metrics: { comparisons: comps, swaps: 0, operations: comps },
        })
      );
    }
  });

  return steps;
}

export function fractionalKnapsackSteps() {
  const items = [
    { name: 'I1', val: 60, wt: 10 },
    { name: 'I2', val: 100, wt: 20 },
    { name: 'I3', val: 120, wt: 30 },
  ];
  const cap = 50;
  const ratios = items.map((x) => x.val / x.wt);
  let rem = cap;
  let total = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Fractional Knapsack (W=${cap}): sort by value/weight ratio [${ratios.join(', ')}].`,
      state: { array: ratios, eliminated: [] },
    }),
  ];

  items.forEach((it, idx) => {
    if (rem <= 0) return;
    const take = Math.min(it.wt, rem);
    const gained = (take / it.wt) * it.val;
    rem -= take;
    total += gained;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `Take ${take}/${it.wt} of ${it.name} (+${gained}). Total = ${total}, rem = ${rem}.`,
        activeIds: [idx],
        pointers: { i: idx },
        state: { array: ratios, eliminated: [] },
        metrics: { comparisons: idx + 1, swaps: 0, operations: idx + 1 },
      })
    );
  });

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: `Maximum Fractional Knapsack value = ${total}.`,
      state: { array: ratios, eliminated: [], foundIndex: 0 },
      metrics: { comparisons: items.length, swaps: 0, operations: items.length },
    })
  );
  return steps;
}

export function jobSequencingSteps() {
  const jobs = [
    { id: 'J1', deadline: 2, profit: 100 },
    { id: 'J2', deadline: 1, profit: 19 },
    { id: 'J3', deadline: 2, profit: 27 },
    { id: 'J4', deadline: 1, profit: 25 },
    { id: 'J5', deadline: 3, profit: 15 },
  ];
  const sorted = [...jobs].sort((a, b) => b.profit - a.profit);
  const slots = [0, 0, 0];
  let totalProfit = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Sort jobs by profit descending; schedule each in latest free slot ≤ deadline.',
      state: { array: [...slots], eliminated: [] },
    }),
  ];

  sorted.forEach((job, idx) => {
    for (let s = Math.min(2, job.deadline - 1); s >= 0; s--) {
      if (slots[s] === 0) {
        slots[s] = job.profit;
        totalProfit += job.profit;
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.INSERT,
            codeLine: 5,
            description: `Assign ${job.id} (profit ${job.profit}) to slot ${s + 1}. Total = ${totalProfit}.`,
            activeIds: [s],
            pointers: { slot: s },
            state: { array: [...slots], eliminated: [] },
            metrics: { comparisons: idx + 1, swaps: 0, operations: idx + 1 },
          })
        );
        break;
      }
    }
  });

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 7,
      description: `Job Sequencing complete! Maximum profit = ${totalProfit}.`,
      state: { array: [...slots], eliminated: [] },
      metrics: { comparisons: sorted.length, swaps: 0, operations: sorted.length },
    })
  );
  return steps;
}

export function huffmanCodingSteps() {
  const nodesStep1 = [
    { id: 'h1', value: '5:a', leftId: null, rightId: null },
    { id: 'h2', value: '9:b', leftId: null, rightId: null },
    { id: 'h3', value: '12:c', leftId: null, rightId: null },
  ];
  const nodesFinal = [
    { id: 'root', value: 26, leftId: 'h3', rightId: 'm1', subLabel: 'root' },
    { id: 'h3', value: '12:c', leftId: null, rightId: null, subLabel: '0' },
    { id: 'm1', value: 14, leftId: 'h1', rightId: 'h2', subLabel: '1' },
    { id: 'h1', value: '5:a', leftId: null, rightId: null, subLabel: '10' },
    { id: 'h2', value: '9:b', leftId: null, rightId: null, subLabel: '11' },
  ];

  return [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Huffman Coding: extract two lowest-frequency nodes (5 and 9) from min-heap.',
      activeIds: ['h1', 'h2'],
      state: { nodes: nodesStep1, visitedIds: [] },
    }),
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.INSERT,
      codeLine: 4,
      description: 'Merge 5 + 9 = 14, then merge 12 + 14 = 26 to form optimal Huffman Tree.',
      activeIds: ['root', 'm1'],
      state: { nodes: nodesFinal, visitedIds: ['h1', 'h2', 'm1', 'h3', 'root'] },
      metrics: { comparisons: 2, swaps: 0, operations: 4 },
    }),
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 6,
      description: 'Prefix codes assigned: c=0, a=10, b=11.',
      state: { nodes: nodesFinal, visitedIds: ['h1', 'h2', 'm1', 'h3', 'root'] },
      metrics: { comparisons: 2, swaps: 0, operations: 4 },
    }),
  ];
}

export function intervalSchedulingSteps() {
  return activitySelectionSteps().map((s, idx) => ({
    ...s,
    stepIndex: idx,
    description: s.description.replace('activity', 'interval').replace('activities', 'intervals'),
  }));
}
