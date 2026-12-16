import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

function buildNodes(arr, circular = false) {
  return arr.map((val, i) => ({
    id: `n${i}`,
    value: val,
    nextId: i < arr.length - 1 ? `n${i + 1}` : circular && arr.length > 0 ? 'n0' : null,
    subLabel: i === 0 ? 'head' : '',
  }));
}

export function singlyLinkedListSteps({ array = [10, 20, 30, 40], target = 25 } = {}) {
  const arr = [...array];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Singly Linked List initialized with [${arr.join(' → ')}].`,
      pointers: arr.length ? { head: 'n0' } : {},
      state: { nodes: buildNodes(arr) },
      metrics: { comparisons: 0, swaps: 0, operations: 0 },
    }),
  ];

  // Traverse to middle and insert target
  const insertPos = Math.min(arr.length, 2);
  for (let i = 0; i < insertPos; i++) {
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.TRAVERSE,
        codeLine: 2,
        description: `Traverse node ${arr[i]} toward insertion index ${insertPos}.`,
        activeIds: [`n${i}`],
        pointers: { head: 'n0', curr: `n${i}` },
        state: { nodes: buildNodes(arr) },
        metrics: { comparisons: 0, swaps: 0, operations: i + 1 },
      })
    );
  }

  arr.splice(insertPos, 0, target);
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.INSERT,
      codeLine: 4,
      description: `Inserted node ${target} at position ${insertPos}.`,
      activeIds: [`n${insertPos}`],
      pointers: { head: 'n0', inserted: `n${insertPos}` },
      state: { nodes: buildNodes(arr) },
      metrics: { comparisons: 0, swaps: 0, operations: insertPos + 1 },
    })
  );

  // Delete last node to demonstrate deletion
  if (arr.length > 1) {
    const removed = arr.pop();
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.DELETE,
        codeLine: 6,
        description: `Deleted tail node (${removed}).`,
        pointers: { head: 'n0' },
        state: { nodes: buildNodes(arr) },
        metrics: { comparisons: 0, swaps: 0, operations: insertPos + 2 },
      })
    );
  }
  return steps;
}

export function doublyLinkedListSteps({ array = [12, 24, 36, 48], target = 6 } = {}) {
  const arr = [...array];
  const makeDoubly = (list) =>
    list.map((v, i) => ({
      id: `d${i}`,
      value: v,
      nextId: i < list.length - 1 ? `d${i + 1}` : null,
      subLabel: i === 0 ? 'prev=null' : i === list.length - 1 ? 'next=null' : 'prev↔next',
    }));

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Doubly Linked List with prev/next pointers: [${arr.join(' ↔ ')}].`,
      pointers: { head: 'd0', tail: `d${arr.length - 1}` },
      state: { nodes: makeDoubly(arr) },
    }),
  ];

  arr.unshift(target);
  steps.push(
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.INSERT,
      codeLine: 3,
      description: `Insert ${target} at head and update head.prev pointer in O(1).`,
      activeIds: ['d0'],
      pointers: { head: 'd0' },
      state: { nodes: makeDoubly(arr) },
      metrics: { comparisons: 0, swaps: 0, operations: 1 },
    })
  );

  for (let i = arr.length - 1; i >= 0; i--) {
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.TRAVERSE,
        codeLine: 5,
        description: `Traverse backward via prev pointer to ${arr[i]}.`,
        activeIds: [`d${i}`],
        pointers: { curr: `d${i}` },
        state: { nodes: makeDoubly(arr) },
        metrics: { comparisons: 0, swaps: 0, operations: 1 + (arr.length - i) },
      })
    );
  }
  return steps;
}

export function circularLinkedListSteps({ array = [5, 10, 15, 20] } = {}) {
  const arr = [...array];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Circular Linked List: tail points back to head (${arr[0]}).`,
      pointers: { head: 'n0' },
      state: { nodes: buildNodes(arr, true) },
    }),
  ];

  for (let step = 0; step <= arr.length; step++) {
    const idx = step % arr.length;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: step === arr.length ? EVENT_TYPES.FOUND : EVENT_TYPES.TRAVERSE,
        codeLine: 3,
        description:
          step === arr.length
            ? `Returned to head (${arr[0]}), completing the circular cycle.`
            : `Visit node ${arr[idx]} and follow next pointer.`,
        activeIds: [`n${idx}`],
        pointers: { head: 'n0', curr: `n${idx}` },
        state: { nodes: buildNodes(arr, true) },
        metrics: { comparisons: 0, swaps: 0, operations: step + 1 },
      })
    );
  }
  return steps;
}

export function linkedListReversalSteps({ array = [1, 2, 3, 4, 5] } = {}) {
  const arr = [...array];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize prev = null, curr = head.',
      pointers: { curr: 'n0' },
      state: { nodes: buildNodes(arr) },
    }),
  ];

  let nodes = buildNodes(arr);
  for (let i = 0; i < arr.length; i++) {
    nodes = nodes.map((n, idx) => {
      if (idx === i) {
        return { ...n, nextId: i === 0 ? null : `n${i - 1}` };
      }
      return n;
    });
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.SWAP,
        codeLine: 4,
        description: `Reverse pointer of node ${arr[i]} to point to ${i === 0 ? 'null' : arr[i - 1]}.`,
        activeIds: [`n${i}`],
        pointers: { prev: `n${i}`, curr: i + 1 < arr.length ? `n${i + 1}` : undefined },
        state: { nodes },
        metrics: { comparisons: 0, swaps: i + 1, operations: i + 1 },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 7,
      description: `Reversal complete! New head is ${arr[arr.length - 1]}.`,
      state: { nodes: buildNodes([...arr].reverse()) },
      metrics: { comparisons: 0, swaps: arr.length, operations: arr.length },
    })
  );
  return steps;
}

export function cycleDetectionSteps({ array = [3, 2, 0, -4, 7] } = {}) {
  const arr = [...array];
  const cycleEntry = Math.min(1, arr.length - 1);
  const nodesWithCycle = arr.map((v, i) => ({
    id: `n${i}`,
    value: v,
    nextId: i < arr.length - 1 ? `n${i + 1}` : `n${cycleEntry}`,
    subLabel: i === arr.length - 1 ? `→ n${cycleEntry}` : '',
  }));

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: "Floyd's Cycle Detection: start slow and fast pointers at head.",
      pointers: { slow: 'n0', fast: 'n0' },
      state: { nodes: nodesWithCycle },
    }),
  ];

  const nextIdx = (idx) => (idx < arr.length - 1 ? idx + 1 : cycleEntry);
  let slow = 0;
  let fast = 0;

  for (let iter = 1; iter <= arr.length + 2; iter++) {
    slow = nextIdx(slow);
    fast = nextIdx(nextIdx(fast));
    const met = slow === fast;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: met ? EVENT_TYPES.FOUND : EVENT_TYPES.TRAVERSE,
        codeLine: met ? 5 : 3,
        description: met
          ? `slow and fast pointers met at node ${arr[slow]} — Cycle detected!`
          : `Advance slow to ${arr[slow]} (+1) and fast to ${arr[fast]} (+2).`,
        activeIds: met ? [`n${slow}`] : [`n${slow}`, `n${fast}`],
        pointers: { slow: `n${slow}`, fast: `n${fast}` },
        state: { nodes: nodesWithCycle },
        metrics: { comparisons: iter, swaps: 0, operations: iter * 2 },
      })
    );
    if (met) break;
  }
  return steps;
}

export function middleNodeSteps({ array = [10, 20, 30, 40, 50] } = {}) {
  const arr = [...array];
  const nodes = buildNodes(arr);
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize slow = head, fast = head.',
      pointers: { slow: 'n0', fast: 'n0' },
      state: { nodes },
    }),
  ];

  let slow = 0;
  let fast = 0;
  let ops = 0;
  while (fast + 1 < arr.length && fast + 2 < arr.length) {
    slow += 1;
    fast += 2;
    ops += 2;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.TRAVERSE,
        codeLine: 3,
        description: `Move slow to [${slow}] (${arr[slow]}) and fast to [${fast}] (${arr[fast]}).`,
        activeIds: [`n${slow}`, `n${fast}`],
        pointers: { slow: `n${slow}`, fast: `n${fast}` },
        state: { nodes },
        metrics: { comparisons: 0, swaps: 0, operations: ops },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 5,
      description: `Middle node is ${arr[slow]} at index ${slow}.`,
      activeIds: [`n${slow}`],
      pointers: { middle: `n${slow}` },
      state: { nodes },
      metrics: { comparisons: 0, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function mergeSortedListsSteps({ array = [1, 3, 5, 2, 4, 6] } = {}) {
  const mid = Math.ceil(array.length / 2);
  const l1 = array.slice(0, mid).sort((a, b) => a - b);
  const l2 = array.slice(mid).sort((a, b) => a - b);
  const merged = [];
  let i = 0;
  let j = 0;
  let comparisons = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Merge List A [${l1.join(', ')}] and List B [${l2.join(', ')}].`,
      state: { nodes: buildNodes([...l1, ...l2]) },
    }),
  ];

  while (i < l1.length && j < l2.length) {
    comparisons += 1;
    if (l1[i] <= l2[j]) {
      merged.push(l1[i++]);
    } else {
      merged.push(l2[j++]);
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `Append ${merged[merged.length - 1]} to merged list.`,
        activeIds: [`n${merged.length - 1}`],
        state: { nodes: buildNodes(merged) },
        metrics: { comparisons, swaps: 0, operations: merged.length },
      })
    );
  }
  while (i < l1.length) merged.push(l1[i++]);
  while (j < l2.length) merged.push(l2[j++]);

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 8,
      description: `Merged sorted list: [${merged.join(' → ')}].`,
      state: { nodes: buildNodes(merged) },
      metrics: { comparisons, swaps: 0, operations: merged.length },
    })
  );
  return steps;
}
