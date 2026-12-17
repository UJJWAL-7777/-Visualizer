import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function hashTableChainingSteps({ array = [15, 22, 8, 29, 12] } = {}) {
  const cap = 7;
  const buckets = Array.from({ length: cap }, () => '·');
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Hash Table of size ${cap} using h(key) = key % ${cap} with chaining.`,
      state: { array: [...buckets], eliminated: [] },
    }),
  ];

  array.forEach((key, idx) => {
    const bucket = Math.abs(key) % cap;
    buckets[bucket] = buckets[bucket] === '·' ? String(key) : `${buckets[bucket]}→${key}`;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `Insert ${key} into bucket ${key} % ${cap} = ${bucket}.`,
        activeIds: [bucket],
        pointers: { bucket },
        state: { array: [...buckets], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: idx + 1 },
      })
    );
  });
  return steps;
}

export function collisionResolutionSteps({ array = [14, 21, 28, 8, 15] } = {}) {
  const cap = 7;
  const table = Array(cap).fill('·');
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Open Addressing (Linear Probing) in table of size ${cap}.`,
      state: { array: [...table], eliminated: [] },
    }),
  ];

  let probes = 0;
  array.forEach((key) => {
    let idx = Math.abs(key) % cap;
    let step = 0;
    while (table[idx] !== '·' && step < cap) {
      probes += 1;
      step += 1;
      idx = (idx + 1) % cap;
    }
    table[idx] = key;
    probes += 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: step > 0 ? EVENT_TYPES.SWAP : EVENT_TYPES.INSERT,
        codeLine: 5,
        description:
          step > 0
            ? `Collision for ${key} (h=${Math.abs(key) % cap}): probed +${step} → placed at index ${idx}.`
            : `Placed ${key} directly at index ${idx}.`,
        activeIds: [idx],
        pointers: { slot: idx },
        state: { array: [...table], eliminated: [] },
        metrics: { comparisons: probes, swaps: step, operations: probes },
      })
    );
  });
  return steps;
}

export function bitwiseOperationsSteps({ n = 13 } = {}) {
  const num = Math.max(0, Math.min(255, Number(n) || 13));
  const bits = num.toString(2).padStart(8, '0').split('').map(Number);
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `8-bit binary representation of ${num}: ${bits.join('')}.`,
      state: { array: [...bits], eliminated: [] },
    }),
  ];

  const shifted = [...bits.slice(1), 0];
  steps.push(
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.TRAVERSE,
      codeLine: 3,
      description: `Left shift (${num} << 1) = ${num << 1}: [${shifted.join('')}].`,
      activeIds: [0, 1, 2, 3, 4, 5, 6, 7],
      state: { array: shifted, eliminated: [] },
      metrics: { comparisons: 0, swaps: 1, operations: 1 },
    })
  );

  const toggled = bits.map((b) => b ^ 1);
  steps.push(
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.INSERT,
      codeLine: 5,
      description: `Bitwise NOT/XOR mask (~bits) flips every bit: [${toggled.join('')}].`,
      activeIds: [0, 1, 2, 3, 4, 5, 6, 7],
      state: { array: toggled, eliminated: [] },
      metrics: { comparisons: 0, swaps: 1, operations: 2 },
    })
  );
  return steps;
}

export function xorProblemsSteps({ array = [4, 1, 2, 1, 2] } = {}) {
  let acc = 0;
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Find Single Number using XOR cancellation (x ^ x = 0, x ^ 0 = x).',
      state: { array: [...array], eliminated: [] },
    }),
  ];

  array.forEach((val, idx) => {
    acc ^= val;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 3,
        description: `acc ^= ${val} → running XOR = ${acc}.`,
        activeIds: [idx],
        pointers: { i: idx },
        state: { array: [...array], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: idx + 1 },
      })
    );
  });

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 5,
      description: `Unique non-paired element = ${acc}!`,
      activeIds: [array.indexOf(acc)].filter((i) => i >= 0),
      state: { array: [...array], eliminated: [], foundIndex: array.indexOf(acc) },
      metrics: { comparisons: 0, swaps: 0, operations: array.length },
    })
  );
  return steps;
}

export function bitmaskingSteps({ array = [10, 20, 30] } = {}) {
  const arr = array.slice(0, 4);
  const totalMasks = 1 << arr.length;
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Enumerate ${totalMasks} subsets of [${arr.join(', ')}] using bitmasks 0..${totalMasks - 1}.`,
      state: { array: arr, eliminated: [] },
    }),
  ];

  for (let mask = 0; mask < totalMasks; mask++) {
    const active = [];
    const subset = [];
    for (let bit = 0; bit < arr.length; bit++) {
      if ((mask >> bit) & 1) {
        active.push(bit);
        subset.push(arr[bit]);
      }
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.HIGHLIGHT,
        codeLine: 4,
        description: `Mask ${mask.toString(2).padStart(arr.length, '0')} (${mask}) → subset [${subset.join(', ')}].`,
        activeIds: active,
        state: { array: arr, eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: mask + 1 },
      })
    );
  }
  return steps;
}
