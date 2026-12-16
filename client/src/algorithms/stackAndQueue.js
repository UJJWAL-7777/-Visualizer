import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function stackSteps({ array = [10, 20, 30, 40] } = {}) {
  const items = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize empty LIFO Stack.',
      state: { mode: 'stack', items: [] },
    }),
  ];

  for (const val of array) {
    items.push(val);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.PUSH,
        codeLine: 3,
        description: `Push ${val} onto top of stack.`,
        activeIds: [items.length - 1],
        pointers: { top: items.length - 1 },
        state: { mode: 'stack', items: [...items] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }

  if (items.length > 0) {
    const popped = items.pop();
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.POP,
        codeLine: 5,
        description: `Pop ${popped} from top of stack (LIFO).`,
        activeIds: items.length > 0 ? [items.length - 1] : [],
        pointers: items.length > 0 ? { top: items.length - 1 } : {},
        state: { mode: 'stack', items: [...items] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}

export function queueSteps({ array = [15, 25, 35, 45] } = {}) {
  const items = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize empty FIFO Queue.',
      state: { mode: 'queue', items: [] },
    }),
  ];

  for (const val of array) {
    items.push(val);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.PUSH,
        codeLine: 3,
        description: `Enqueue ${val} at rear.`,
        activeIds: [items.length - 1],
        pointers: { front: 0, rear: items.length - 1 },
        state: { mode: 'queue', items: [...items] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }

  if (items.length > 0) {
    const removed = items.shift();
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.POP,
        codeLine: 5,
        description: `Dequeue ${removed} from front (FIFO).`,
        activeIds: items.length > 0 ? [0] : [],
        pointers: items.length > 0 ? { front: 0, rear: items.length - 1 } : {},
        state: { mode: 'queue', items: [...items] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}

export function circularQueueSteps({ array = [10, 20, 30, 40], target = 50 } = {}) {
  const cap = Math.max(4, array.length);
  const ring = new Array(cap).fill('·');
  let front = 0;
  let rear = -1;
  let count = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize Circular Queue of capacity ${cap}.`,
      state: { mode: 'queue', items: [...ring] },
    }),
  ];

  for (const val of array.slice(0, cap)) {
    rear = (rear + 1) % cap;
    ring[rear] = val;
    count += 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.PUSH,
        codeLine: 3,
        description: `Enqueue ${val} at rear = ${rear}.`,
        activeIds: [rear],
        pointers: { front, rear },
        state: { mode: 'queue', items: [...ring] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }

  if (count > 0) {
    const removed = ring[front];
    ring[front] = '·';
    front = (front + 1) % cap;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.POP,
        codeLine: 5,
        description: `Dequeue ${removed}; advance front to ${front}.`,
        activeIds: [front],
        pointers: { front, rear },
        state: { mode: 'queue', items: [...ring] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }

  rear = (rear + 1) % cap;
  ring[rear] = target;
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.INSERT,
      codeLine: 7,
      description: `Wrap around rear = (rear + 1) % ${cap} = ${rear} and insert ${target}.`,
      activeIds: [rear],
      pointers: { front, rear },
      state: { mode: 'queue', items: [...ring] },
      metrics: { comparisons: 0, swaps: 0, operations: steps.length },
    })
  );
  return steps;
}

export function dequeSteps({ array = [20, 30, 40], target = 10 } = {}) {
  const items = [...array];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize Double-Ended Queue (Deque): [${items.join(', ')}].`,
      pointers: { front: 0, rear: items.length - 1 },
      state: { mode: 'queue', items: [...items] },
    }),
  ];

  items.unshift(target);
  steps.push(
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.PUSH,
      codeLine: 3,
      description: `pushFront(${target}) inserts at index 0.`,
      activeIds: [0],
      pointers: { front: 0, rear: items.length - 1 },
      state: { mode: 'queue', items: [...items] },
      metrics: { comparisons: 0, swaps: 0, operations: 1 },
    })
  );

  const back = items.pop();
  steps.push(
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.POP,
      codeLine: 5,
      description: `popBack() removes ${back} from rear.`,
      activeIds: [items.length - 1],
      pointers: { front: 0, rear: items.length - 1 },
      state: { mode: 'queue', items: [...items] },
      metrics: { comparisons: 0, swaps: 0, operations: 2 },
    })
  );
  return steps;
}

export function monotonicStackSteps({ array = [4, 5, 2, 10, 8] } = {}) {
  const stack = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Maintain a decreasing Monotonic Stack for Next Greater Element.',
      state: { mode: 'stack', items: [] },
    }),
  ];

  let comps = 0;
  for (const val of array) {
    while (stack.length > 0 && stack[stack.length - 1] < val) {
      comps += 1;
      const popped = stack.pop();
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.POP,
          codeLine: 4,
          description: `${val} > ${popped}: Next Greater for ${popped} is ${val}. Pop ${popped}.`,
          activeIds: stack.length > 0 ? [stack.length - 1] : [],
          state: { mode: 'stack', items: [...stack] },
          metrics: { comparisons: comps, swaps: 0, operations: steps.length },
        })
      );
    }
    stack.push(val);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.PUSH,
        codeLine: 6,
        description: `Push ${val} onto monotonic stack.`,
        activeIds: [stack.length - 1],
        pointers: { top: stack.length - 1 },
        state: { mode: 'stack', items: [...stack] },
        metrics: { comparisons: comps, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}

export function monotonicQueueSteps({ array = [1, 3, -1, -3, 5, 3, 6], k = 3 } = {}) {
  const win = Math.max(1, Math.min(array.length, Number(k) || 3));
  const dq = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Monotonic Decreasing Queue for Sliding Window Max (k = ${win}).`,
      state: { mode: 'queue', items: [] },
    }),
  ];

  for (let i = 0; i < array.length; i++) {
    while (dq.length > 0 && dq[0] <= i - win) dq.shift();
    while (dq.length > 0 && array[dq[dq.length - 1]] <= array[i]) dq.pop();
    dq.push(i);

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: i >= win - 1 ? EVENT_TYPES.FOUND : EVENT_TYPES.PUSH,
        codeLine: 5,
        description:
          i >= win - 1
            ? `Window ends at [${i}]: max is ${array[dq[0]]} (front of deque).`
            : `Push index ${i} (${array[i]}) keeping queue decreasing.`,
        activeIds: [0],
        pointers: { front: 0, rear: dq.length - 1 },
        state: { mode: 'queue', items: dq.map((idx) => array[idx]) },
        metrics: { comparisons: i + 1, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}

export function priorityQueueSteps({ array = [40, 15, 30, 10, 50] } = {}) {
  const heap = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize Min-Heap Priority Queue.',
      state: { mode: 'queue', items: [] },
    }),
  ];

  for (const val of array) {
    heap.push(val);
    let idx = heap.length - 1;
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (heap[parent] <= heap[idx]) break;
      [heap[parent], heap[idx]] = [heap[idx], heap[parent]];
      idx = parent;
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.PUSH,
        codeLine: 4,
        description: `Insert ${val} and bubble up; min at front is ${heap[0]}.`,
        activeIds: [idx],
        pointers: { min: 0 },
        state: { mode: 'queue', items: [...heap] },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
  }

  if (heap.length > 0) {
    const minVal = heap[0];
    heap[0] = heap[heap.length - 1];
    heap.pop();
    let idx = 0;
    while (true) {
      const l = 2 * idx + 1;
      const r = 2 * idx + 2;
      let smallest = idx;
      if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
      if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
      if (smallest === idx) break;
      [heap[idx], heap[smallest]] = [heap[smallest], heap[idx]];
      idx = smallest;
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.POP,
        codeLine: 7,
        description: `Extract min (${minVal}) and heapify down.`,
        activeIds: heap.length ? [0] : [],
        state: { mode: 'queue', items: [...heap] },
        metrics: { comparisons: steps.length, swaps: 1, operations: steps.length },
      })
    );
  }
  return steps;
}
