import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function linearSearchSteps({ array = [14, 7, 23, 42, 8, 19], target = 42 } = {}) {
  const arr = [...array];
  const steps = [];
  let comparisons = 0;

  steps.push(
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Start Linear Search for target ${target} in array of length ${arr.length}.`,
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 0 },
    })
  );

  for (let i = 0; i < arr.length; i++) {
    comparisons += 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPARE,
        codeLine: 2,
        description: `Compare index ${i} (${arr[i]}) with target ${target}.`,
        activeIds: [i],
        pointers: { i },
        state: { array: arr, eliminated: Array.from({ length: i }, (_, k) => k) },
        metrics: { comparisons, swaps: 0, operations: comparisons },
      })
    );

    if (arr[i] === target) {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 3,
          description: `Target ${target} found at index ${i}!`,
          activeIds: [i],
          pointers: { found: i },
          state: { array: arr, eliminated: Array.from({ length: i }, (_, k) => k), foundIndex: i },
          metrics: { comparisons, swaps: 0, operations: comparisons },
        })
      );
      return steps;
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.ELIMINATE,
      codeLine: 5,
      description: `Target ${target} is not present in the array.`,
      state: { array: arr, eliminated: arr.map((_, idx) => idx) },
      metrics: { comparisons, swaps: 0, operations: comparisons },
    })
  );
  return steps;
}

export function binarySearchSteps({ array = [5, 12, 19, 27, 34, 42, 58, 71], target = 42 } = {}) {
  const arr = [...array].sort((a, b) => a - b);
  const steps = [];
  const eliminated = new Set();
  let low = 0;
  let high = arr.length - 1;
  let comparisons = 0;

  steps.push(
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize Binary Search on sorted array for target ${target}.`,
      pointers: { low, high },
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 0 },
    })
  );

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons += 1;

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPARE,
        codeLine: 4,
        description: `Check middle index ${mid} (value ${arr[mid]}) against target ${target}.`,
        activeIds: [mid],
        pointers: { low, mid, high },
        state: { array: arr, eliminated: [...eliminated] },
        metrics: { comparisons, swaps: 0, operations: comparisons },
      })
    );

    if (arr[mid] === target) {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 5,
          description: `Found target ${target} at index ${mid}!`,
          activeIds: [mid],
          pointers: { mid },
          state: { array: arr, eliminated: [...eliminated], foundIndex: mid },
          metrics: { comparisons, swaps: 0, operations: comparisons },
        })
      );
      return steps;
    }

    if (arr[mid] < target) {
      for (let k = low; k <= mid; k++) eliminated.add(k);
      low = mid + 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.ELIMINATE,
          codeLine: 6,
          description: `${arr[mid]} < ${target}, eliminate left half and set low = ${low}.`,
          pointers: { low, high },
          state: { array: arr, eliminated: [...eliminated] },
          metrics: { comparisons, swaps: 0, operations: comparisons },
        })
      );
    } else {
      for (let k = mid; k <= high; k++) eliminated.add(k);
      high = mid - 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.ELIMINATE,
          codeLine: 7,
          description: `${arr[mid]} > ${target}, eliminate right half and set high = ${high}.`,
          pointers: { low, high },
          state: { array: arr, eliminated: [...eliminated] },
          metrics: { comparisons, swaps: 0, operations: comparisons },
        })
      );
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 9,
      description: `Search space exhausted. Target ${target} not found.`,
      state: { array: arr, eliminated: [...eliminated] },
      metrics: { comparisons, swaps: 0, operations: comparisons },
    })
  );
  return steps;
}

export function twoPointersSteps({ array = [2, 7, 11, 15, 19, 24], target = 26 } = {}) {
  const arr = [...array].sort((a, b) => a - b);
  const steps = [];
  let left = 0;
  let right = arr.length - 1;
  let comparisons = 0;

  steps.push(
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Find two elements in sorted array summing to ${target}.`,
      pointers: { left, right },
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 0 },
    })
  );

  while (left < right) {
    const sum = arr[left] + arr[right];
    comparisons += 1;

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPARE,
        codeLine: 4,
        description: `Sum arr[${left}] (${arr[left]}) + arr[${right}] (${arr[right]}) = ${sum} vs target ${target}.`,
        activeIds: [left, right],
        pointers: { left, right },
        state: { array: arr, eliminated: [] },
        metrics: { comparisons, swaps: 0, operations: comparisons },
      })
    );

    if (sum === target) {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 5,
          description: `Pair found at indices ${left} and ${right}: ${arr[left]} + ${arr[right]} = ${target}!`,
          activeIds: [left, right],
          pointers: { left, right },
          state: { array: arr, eliminated: [], foundIndex: left },
          metrics: { comparisons, swaps: 0, operations: comparisons },
        })
      );
      return steps;
    }

    if (sum < target) {
      left += 1;
    } else {
      right -= 1;
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 8,
      description: `No pair sums to ${target}.`,
      state: { array: arr, eliminated: arr.map((_, i) => i) },
      metrics: { comparisons, swaps: 0, operations: comparisons },
    })
  );
  return steps;
}

export function slidingWindowSteps({ array = [4, 2, 1, 7, 8, 1, 2, 8], k = 3 } = {}) {
  const arr = [...array];
  const winSize = Math.max(1, Math.min(arr.length, Number(k) || 3));
  const steps = [];
  let windowSum = 0;
  let maxSum = -Infinity;
  let bestStart = 0;
  let ops = 0;

  for (let i = 0; i < winSize; i++) {
    windowSum += arr[i];
    ops += 1;
  }
  maxSum = windowSum;

  steps.push(
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.HIGHLIGHT,
      codeLine: 2,
      description: `Initial window [0..${winSize - 1}] has sum ${windowSum} (max = ${maxSum}).`,
      activeIds: Array.from({ length: winSize }, (_, idx) => idx),
      pointers: { start: 0, end: winSize - 1 },
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: 1, swaps: 0, operations: ops },
    })
  );

  for (let i = winSize; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - winSize];
    ops += 2;
    const start = i - winSize + 1;
    if (windowSum > maxSum) {
      maxSum = windowSum;
      bestStart = start;
    }

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.TRAVERSE,
        codeLine: 5,
        description: `Slide window to [${start}..${i}]: sum = ${windowSum}, best = ${maxSum}.`,
        activeIds: Array.from({ length: winSize }, (_, offset) => start + offset),
        pointers: { start, end: i },
        state: { array: arr, eliminated: [] },
        metrics: { comparisons: i - winSize + 2, swaps: 0, operations: ops },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: `Maximum subarray sum of size ${winSize} is ${maxSum} at [${bestStart}..${bestStart + winSize - 1}].`,
      activeIds: Array.from({ length: winSize }, (_, offset) => bestStart + offset),
      pointers: { bestStart },
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: arr.length - winSize + 1, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function prefixSumSteps({ array = [3, 1, 4, 1, 5, 9] } = {}) {
  const prefix = [...array];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Start Prefix Sum array with original values: [${prefix.join(', ')}].`,
      activeIds: [0],
      pointers: { i: 0 },
      state: { array: [...prefix], eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 0 },
    }),
  ];

  for (let i = 1; i < prefix.length; i++) {
    prefix[i] = prefix[i - 1] + prefix[i];
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 3,
        description: `prefix[${i}] = prefix[${i - 1}] + arr[${i}] = ${prefix[i]}.`,
        activeIds: [i],
        pointers: { i },
        state: { array: [...prefix], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: i },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 5,
      description: `Prefix Sum array complete: [${prefix.join(', ')}].`,
      state: { array: [...prefix], eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: prefix.length - 1 },
    })
  );
  return steps;
}

export function differenceArraySteps({ array = [10, 10, 10, 10, 10, 10], k = 5 } = {}) {
  const n = array.length;
  const diff = new Array(n).fill(0);
  diff[0] = array[0];
  for (let i = 1; i < n; i++) diff[i] = array[i] - array[i - 1];

  const l = 1;
  const r = Math.max(l, n - 2);
  const val = Number(k) || 5;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Constructed difference array: [${diff.join(', ')}].`,
      state: { array: [...diff], eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: n },
    }),
  ];

  diff[l] += val;
  steps.push(
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.INSERT,
      codeLine: 3,
      description: `Add +${val} at diff[${l}] to start range update [${l}..${r}].`,
      activeIds: [l],
      pointers: { l },
      state: { array: [...diff], eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: n + 1 },
    })
  );

  if (r + 1 < n) {
    diff[r + 1] -= val;
    steps.push(
      createStepSnapshot({
        stepIndex: 2,
        type: EVENT_TYPES.DELETE,
        codeLine: 4,
        description: `Subtract ${val} at diff[${r + 1}] to stop update after index ${r}.`,
        activeIds: [r + 1],
        pointers: { l, 'r+1': r + 1 },
        state: { array: [...diff], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: n + 2 },
      })
    );
  }

  const rebuilt = [...diff];
  for (let i = 1; i < n; i++) {
    rebuilt[i] = rebuilt[i - 1] + rebuilt[i];
  }
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 6,
      description: `Prefix sum reconstructs updated array: [${rebuilt.join(', ')}].`,
      activeIds: Array.from({ length: r - l + 1 }, (_, idx) => l + idx),
      state: { array: rebuilt, eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: n + 2 + n },
    })
  );
  return steps;
}

export function kadaneSteps({ array = [-2, 1, -3, 4, -1, 2, 1, -5, 4] } = {}) {
  const arr = [...array];
  let currSum = arr[0];
  let maxSum = arr[0];
  let start = 0;
  let bestStart = 0;
  let bestEnd = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize currSum = ${currSum}, maxSum = ${maxSum} at index 0.`,
      activeIds: [0],
      pointers: { i: 0 },
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 1 },
    }),
  ];

  for (let i = 1; i < arr.length; i++) {
    if (currSum + arr[i] < arr[i]) {
      currSum = arr[i];
      start = i;
    } else {
      currSum += arr[i];
    }

    if (currSum > maxSum) {
      maxSum = currSum;
      bestStart = start;
      bestEnd = i;
    }

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 4,
        description: `At index ${i} (${arr[i]}): currSum = ${currSum}, maxSum = ${maxSum}.`,
        activeIds: Array.from({ length: i - start + 1 }, (_, k) => start + k),
        pointers: { start, i },
        state: { array: arr, eliminated: [] },
        metrics: { comparisons: i * 2, swaps: 0, operations: i * 2 },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: `Maximum subarray sum is ${maxSum} across indices [${bestStart}..${bestEnd}].`,
      activeIds: Array.from({ length: bestEnd - bestStart + 1 }, (_, k) => bestStart + k),
      pointers: { bestStart, bestEnd },
      state: { array: arr, eliminated: [] },
      metrics: { comparisons: (arr.length - 1) * 2, swaps: 0, operations: (arr.length - 1) * 2 },
    })
  );
  return steps;
}

export function binarySearchOnAnswerSteps({ array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k = 5 } = {}) {
  const weights = [...array];
  const daysLimit = Math.max(1, Number(k) || 5);
  let low = Math.max(...weights);
  let high = weights.reduce((a, b) => a + b, 0);
  const candidates = [];
  for (let cap = low; cap <= high; cap += Math.max(1, Math.floor((high - low) / 7))) {
    candidates.push(cap);
  }
  if (candidates[candidates.length - 1] !== high) candidates.push(high);

  const canShip = (cap) => {
    let days = 1;
    let load = 0;
    for (const w of weights) {
      if (load + w > cap) {
        days += 1;
        load = 0;
      }
      load += w;
    }
    return days <= daysLimit;
  };

  let cLow = 0;
  let cHigh = candidates.length - 1;
  let ansIdx = cHigh;
  const eliminated = new Set();
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Search capacity space [${low}..${high}] to ship weights in ≤ ${daysLimit} days.`,
      pointers: { low: 0, high: cHigh },
      state: { array: candidates, eliminated: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 0 },
    }),
  ];

  let comps = 0;
  while (cLow <= cHigh) {
    const mid = Math.floor((cLow + cHigh) / 2);
    const cap = candidates[mid];
    comps += 1;
    const feasible = canShip(cap);

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPARE,
        codeLine: 4,
        description: `Test capacity ${cap}: ${feasible ? 'feasible' : 'too small'} for ${daysLimit} days.`,
        activeIds: [mid],
        pointers: { low: cLow, mid, high: cHigh },
        state: { array: candidates, eliminated: [...eliminated] },
        metrics: { comparisons: comps, swaps: 0, operations: comps },
      })
    );

    if (feasible) {
      ansIdx = mid;
      for (let i = mid + 1; i <= cHigh; i++) eliminated.add(i);
      cHigh = mid - 1;
    } else {
      for (let i = cLow; i <= mid; i++) eliminated.add(i);
      cLow = mid + 1;
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 8,
      description: `Minimum feasible capacity found: ${candidates[ansIdx]}.`,
      activeIds: [ansIdx],
      pointers: { answer: ansIdx },
      state: { array: candidates, eliminated: [...eliminated], foundIndex: ansIdx },
      metrics: { comparisons: comps, swaps: 0, operations: comps },
    })
  );
  return steps;
}
