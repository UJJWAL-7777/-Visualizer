import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

const DEFAULT_ARRAY = [48, 22, 75, 14, 62, 35, 90, 28];

function initStep(arr, desc) {
  return createStepSnapshot({
    stepIndex: 0,
    type: EVENT_TYPES.INIT,
    codeLine: 1,
    description: desc,
    state: { array: [...arr], sortedIndices: [] },
    metrics: { comparisons: 0, swaps: 0, operations: 0 },
  });
}

function completeStep(steps, arr, metrics) {
  return createStepSnapshot({
    stepIndex: steps.length,
    type: EVENT_TYPES.COMPLETE,
    codeLine: 9,
    description: `Sorting complete: [${arr.join(', ')}].`,
    state: { array: [...arr], sortedIndices: arr.map((_, i) => i) },
    metrics,
  });
}

export function bubbleSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const steps = [initStep(arr, 'Start Bubble Sort.')];
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - i - 1; j++) {
      comparisons += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.COMPARE,
          codeLine: 3,
          description: `Compare arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}).`,
          activeIds: [j, j + 1],
          pointers: { j, 'j+1': j + 1 },
          state: { array: [...arr], sortedIndices: [...sorted] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps += 1;
        swapped = true;
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.SWAP,
            codeLine: 4,
            description: `Swap ${arr[j + 1]} and ${arr[j]}.`,
            activeIds: [j, j + 1],
            pointers: { j, 'j+1': j + 1 },
            state: { array: [...arr], sortedIndices: [...sorted] },
            metrics: { comparisons, swaps, operations: comparisons + swaps },
          })
        );
      }
    }
    sorted.push(arr.length - 1 - i);
    if (!swapped) break;
  }

  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}

export function selectionSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const steps = [initStep(arr, 'Start Selection Sort.')];
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      comparisons += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.COMPARE,
          codeLine: 4,
          description: `Compare candidate arr[${j}] (${arr[j]}) with current min arr[${minIdx}] (${arr[minIdx]}).`,
          activeIds: [minIdx, j],
          pointers: { min: minIdx, j },
          state: { array: [...arr], sortedIndices: [...sorted] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.SWAP,
          codeLine: 6,
          description: `Place minimum ${arr[i]} at index ${i}.`,
          activeIds: [i, minIdx],
          pointers: { i, min: minIdx },
          state: { array: [...arr], sortedIndices: [...sorted] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
    }
    sorted.push(i);
  }
  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}

export function insertionSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const steps = [initStep(arr, 'Start Insertion Sort.')];
  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.HIGHLIGHT,
        codeLine: 2,
        description: `Pick key = ${key} at index ${i} to insert into sorted prefix.`,
        activeIds: [i],
        pointers: { i },
        state: { array: [...arr], sortedIndices: Array.from({ length: i }, (_, k) => k) },
        metrics: { comparisons, swaps, operations: comparisons + swaps },
      })
    );

    while (j >= 0 && arr[j] > key) {
      comparisons += 1;
      arr[j + 1] = arr[j];
      swaps += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.SWAP,
          codeLine: 4,
          description: `Shift ${arr[j]} right to index ${j + 1}.`,
          activeIds: [j, j + 1],
          pointers: { j },
          state: { array: [...arr], sortedIndices: [] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      j -= 1;
    }
    arr[j + 1] = key;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 6,
        description: `Insert key ${key} at index ${j + 1}.`,
        activeIds: [j + 1],
        pointers: { pos: j + 1 },
        state: { array: [...arr], sortedIndices: Array.from({ length: i + 1 }, (_, k) => k) },
        metrics: { comparisons, swaps, operations: comparisons + swaps },
      })
    );
  }
  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}

export function mergeSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const steps = [initStep(arr, 'Start Merge Sort (divide and conquer).')];
  let comparisons = 0;
  let swaps = 0;

  function merge(l, m, r) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      comparisons += 1;
      if (left[i] <= right[j]) {
        arr[k] = left[i++];
      } else {
        arr[k] = right[j++];
        swaps += 1;
      }
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 6,
          description: `Merge value ${arr[k]} into index ${k} for range [${l}..${r}].`,
          activeIds: [k],
          pointers: { l, k, r },
          state: { array: [...arr], sortedIndices: [] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      k += 1;
    }

    while (i < left.length) {
      arr[k] = left[i++];
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 7,
          description: `Copy remaining left element ${arr[k]} to index ${k}.`,
          activeIds: [k],
          state: { array: [...arr], sortedIndices: [] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      k += 1;
    }

    while (j < right.length) {
      arr[k] = right[j++];
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 8,
          description: `Copy remaining right element ${arr[k]} to index ${k}.`,
          activeIds: [k],
          state: { array: [...arr], sortedIndices: [] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      k += 1;
    }
  }

  function sort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    sort(l, m);
    sort(m + 1, r);
    merge(l, m, r);
  }

  sort(0, arr.length - 1);
  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}

export function quickSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const steps = [initStep(arr, 'Start Quick Sort (Lomuto partition).')];
  const sorted = new Set();
  let comparisons = 0;
  let swaps = 0;

  function partition(low, high) {
    const pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      comparisons += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.COMPARE,
          codeLine: 4,
          description: `Compare arr[${j}] (${arr[j]}) with pivot ${pivot}.`,
          activeIds: [j, high],
          pointers: { j, pivot: high },
          state: { array: [...arr], sortedIndices: [...sorted] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      if (arr[j] < pivot) {
        i += 1;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps += 1;
          steps.push(
            createStepSnapshot({
              stepIndex: steps.length,
              type: EVENT_TYPES.SWAP,
              codeLine: 5,
              description: `Swap ${arr[i]} and ${arr[j]}.`,
              activeIds: [i, j],
              pointers: { i, j },
              state: { array: [...arr], sortedIndices: [...sorted] },
              metrics: { comparisons, swaps, operations: comparisons + swaps },
            })
          );
        }
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    swaps += 1;
    sorted.add(i + 1);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.SWAP,
        codeLine: 7,
        description: `Place pivot ${pivot} at its final index ${i + 1}.`,
        activeIds: [i + 1],
        state: { array: [...arr], sortedIndices: [...sorted] },
        metrics: { comparisons, swaps, operations: comparisons + swaps },
      })
    );
    return i + 1;
  }

  function sort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    } else if (low === high) {
      sorted.add(low);
    }
  }

  sort(0, arr.length - 1);
  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}

export function heapSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const n = arr.length;
  const steps = [initStep(arr, 'Start Heap Sort (build max-heap then extract).')];
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  function heapify(size, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < size) {
      comparisons += 1;
      if (arr[left] > arr[largest]) largest = left;
    }
    if (right < size) {
      comparisons += 1;
      if (arr[right] > arr[largest]) largest = right;
    }
    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      swaps += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.SWAP,
          codeLine: 5,
          description: `Heapify: swap index ${i} and ${largest}.`,
          activeIds: [i, largest],
          state: { array: [...arr], sortedIndices: [...sorted] },
          metrics: { comparisons, swaps, operations: comparisons + swaps },
        })
      );
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    swaps += 1;
    sorted.push(i);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.SWAP,
        codeLine: 8,
        description: `Move heap max ${arr[i]} to sorted index ${i}.`,
        activeIds: [0, i],
        state: { array: [...arr], sortedIndices: [...sorted] },
        metrics: { comparisons, swaps, operations: comparisons + swaps },
      })
    );
    heapify(i, 0);
  }
  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}

export function countingSortSteps({ array = [4, 2, 2, 8, 3, 3, 1, 5] } = {}) {
  const arr = array.map((v) => Math.max(0, Math.round(v)));
  const max = Math.max(0, ...arr);
  const count = new Array(max + 1).fill(0);
  const steps = [initStep(arr, `Start Counting Sort (range 0..${max}).`)];
  let ops = 0;

  for (let i = 0; i < arr.length; i++) {
    count[arr[i]] += 1;
    ops += 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 3,
        description: `Count occurrence of ${arr[i]} (count[${arr[i]}] = ${count[arr[i]]}).`,
        activeIds: [i],
        state: { array: [...arr], sortedIndices: [] },
        metrics: { comparisons: 0, swaps: 0, operations: ops },
      })
    );
  }

  let idx = 0;
  for (let val = 0; val <= max; val++) {
    while (count[val] > 0) {
      arr[idx] = val;
      count[val] -= 1;
      ops += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 6,
          description: `Write ${val} at sorted index ${idx}.`,
          activeIds: [idx],
          state: { array: [...arr], sortedIndices: Array.from({ length: idx + 1 }, (_, k) => k) },
          metrics: { comparisons: 0, swaps: 0, operations: ops },
        })
      );
      idx += 1;
    }
  }
  steps.push(completeStep(steps, arr, { comparisons: 0, swaps: 0, operations: ops }));
  return steps;
}

export function radixSortSteps({ array = [170, 45, 75, 90, 802, 24, 2, 66] } = {}) {
  let arr = array.map((v) => Math.max(0, Math.round(v)));
  const max = Math.max(0, ...arr);
  const steps = [initStep(arr, 'Start Radix Sort (LSD base-10 passes).')];
  let ops = 0;

  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const output = new Array(arr.length).fill(0);
    const count = new Array(10).fill(0);
    for (let i = 0; i < arr.length; i++) count[Math.floor(arr[i] / exp) % 10] += 1;
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];
    for (let i = arr.length - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      output[count[digit] - 1] = arr[i];
      count[digit] -= 1;
      ops += 1;
    }
    arr = output;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `Completed digit pass for place exp = ${exp}.`,
        activeIds: arr.map((_, i) => i),
        state: { array: [...arr], sortedIndices: [] },
        metrics: { comparisons: 0, swaps: 0, operations: ops },
      })
    );
  }
  steps.push(completeStep(steps, arr, { comparisons: 0, swaps: 0, operations: ops }));
  return steps;
}

export function bucketSortSteps({ array = [42, 32, 33, 52, 37, 47, 51] } = {}) {
  const arr = [...array];
  const n = arr.length;
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  const bucketCount = Math.max(1, Math.min(5, n));
  const buckets = Array.from({ length: bucketCount }, () => []);
  const steps = [initStep(arr, `Distribute elements into ${bucketCount} buckets.`)];
  let ops = 0;

  for (let i = 0; i < n; i++) {
    const ratio = max === min ? 0 : (arr[i] - min) / (max - min + 1);
    const bIdx = Math.min(bucketCount - 1, Math.floor(ratio * bucketCount));
    buckets[bIdx].push(arr[i]);
    ops += 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 3,
        description: `Place ${arr[i]} into bucket #${bIdx}.`,
        activeIds: [i],
        state: { array: [...arr], sortedIndices: [] },
        metrics: { comparisons: 0, swaps: 0, operations: ops },
      })
    );
  }

  let idx = 0;
  for (let b = 0; b < bucketCount; b++) {
    buckets[b].sort((a, c) => a - c);
    for (const val of buckets[b]) {
      arr[idx] = val;
      ops += 1;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 6,
          description: `Collect ${val} from bucket #${b} into index ${idx}.`,
          activeIds: [idx],
          state: { array: [...arr], sortedIndices: Array.from({ length: idx + 1 }, (_, k) => k) },
          metrics: { comparisons: 0, swaps: 0, operations: ops },
        })
      );
      idx += 1;
    }
  }
  steps.push(completeStep(steps, arr, { comparisons: 0, swaps: 0, operations: ops }));
  return steps;
}

export function shellSortSteps({ array = DEFAULT_ARRAY } = {}) {
  const arr = [...array];
  const n = arr.length;
  const steps = [initStep(arr, 'Start Shell Sort (gap-based insertion).')];
  let comparisons = 0;
  let swaps = 0;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > temp) {
        comparisons += 1;
        arr[j] = arr[j - gap];
        swaps += 1;
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.SWAP,
            codeLine: 4,
            description: `Gap ${gap}: shift ${arr[j]} to index ${j}.`,
            activeIds: [j, j - gap],
            pointers: { j, 'j-gap': j - gap },
            state: { array: [...arr], sortedIndices: [] },
            metrics: { comparisons, swaps, operations: comparisons + swaps },
          })
        );
        j -= gap;
      }
      arr[j] = temp;
    }
  }
  steps.push(completeStep(steps, arr, { comparisons, swaps, operations: comparisons + swaps }));
  return steps;
}
