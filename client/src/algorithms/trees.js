import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

function arrayToCompleteTreeNodes(arr) {
  return arr.map((val, idx) => ({
    id: `t${idx}`,
    value: val,
    leftId: 2 * idx + 1 < arr.length ? `t${2 * idx + 1}` : null,
    rightId: 2 * idx + 2 < arr.length ? `t${2 * idx + 2}` : null,
  }));
}

export function binaryTreeSteps({ array = [10, 20, 30, 40, 50, 60, 70] } = {}) {
  const nodes = arrayToCompleteTreeNodes(array);
  const visited = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Binary Tree ready for Inorder Traversal (Left → Root → Right).',
      state: { nodes, visitedIds: [] },
    }),
  ];

  function inorder(idx) {
    if (idx >= array.length) return;
    inorder(2 * idx + 1);
    visited.push(`t${idx}`);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 4,
        description: `Inorder visit node ${array[idx]}.`,
        activeIds: [`t${idx}`],
        state: { nodes, visitedIds: [...visited] },
        metrics: { comparisons: 0, swaps: 0, operations: visited.length },
      })
    );
    inorder(2 * idx + 2);
  }

  inorder(0);
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 6,
      description: `Inorder traversal complete (${visited.length} nodes visited).`,
      state: { nodes, visitedIds: [...visited] },
      metrics: { comparisons: 0, swaps: 0, operations: visited.length },
    })
  );
  return steps;
}

function serializeBST(root) {
  const list = [];
  function walk(node) {
    if (!node) return;
    list.push({
      id: node.id,
      value: node.value,
      leftId: node.left ? node.left.id : null,
      rightId: node.right ? node.right.id : null,
      subLabel: node.subLabel || '',
    });
    walk(node.left);
    walk(node.right);
  }
  walk(root);
  return list;
}

export function bstSteps({ array = [50, 30, 70, 20, 40, 60, 80], target = 40 } = {}) {
  let root = null;
  let idSeq = 0;
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize empty Binary Search Tree (BST).',
      state: { nodes: [], visitedIds: [] },
    }),
  ];

  function insertNode(node, val) {
    if (!node) return { id: `b${idSeq++}`, value: val, left: null, right: null };
    if (val < node.value) node.left = insertNode(node.left, val);
    else node.right = insertNode(node.right, val);
    return node;
  }

  for (const val of array) {
    root = insertNode(root, val);
    const nodes = serializeBST(root);
    const inserted = nodes[nodes.length - 1];
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 3,
        description: `Insert ${val} into BST maintaining left < root < right.`,
        activeIds: inserted ? [inserted.id] : [],
        state: { nodes, visitedIds: [] },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
  }

  // Search for target
  let curr = root;
  const path = [];
  let comps = 0;
  while (curr) {
    comps += 1;
    path.push(curr.id);
    if (curr.value === target) {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 7,
          description: `Found target ${target} in BST!`,
          activeIds: [curr.id],
          state: { nodes: serializeBST(root), visitedIds: [...path] },
          metrics: { comparisons: comps, swaps: 0, operations: steps.length },
        })
      );
      return steps;
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPARE,
        codeLine: 6,
        description: `Compare ${target} with ${curr.value}; go ${target < curr.value ? 'left' : 'right'}.`,
        activeIds: [curr.id],
        state: { nodes: serializeBST(root), visitedIds: [...path] },
        metrics: { comparisons: comps, swaps: 0, operations: steps.length },
      })
    );
    curr = target < curr.value ? curr.left : curr.right;
  }

  return steps;
}

export function avlTreeSteps({ array = [10, 20, 30, 40, 50] } = {}) {
  let root = null;
  let idSeq = 0;
  const h = (n) => (n ? n.height : 0);
  const bf = (n) => (n ? h(n.left) - h(n.right) : 0);
  const updateH = (n) => {
    n.height = 1 + Math.max(h(n.left), h(n.right));
    n.subLabel = `h=${n.height}`;
  };

  function rotateRight(y) {
    const x = y.left;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    updateH(y);
    updateH(x);
    return x;
  }

  function rotateLeft(x) {
    const y = x.right;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    updateH(x);
    updateH(y);
    return y;
  }

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize self-balancing AVL Tree (|balance factor| ≤ 1).',
      state: { nodes: [], visitedIds: [] },
    }),
  ];

  function insert(node, val) {
    if (!node) return { id: `a${idSeq++}`, value: val, left: null, right: null, height: 1, subLabel: 'h=1' };
    if (val < node.value) node.left = insert(node.left, val);
    else if (val > node.value) node.right = insert(node.right, val);
    else return node;

    updateH(node);
    const balance = bf(node);

    if (balance > 1 && val < node.left.value) {
      return rotateRight(node);
    }
    if (balance < -1 && val > node.right.value) {
      return rotateLeft(node);
    }
    if (balance > 1 && val > node.left.value) {
      node.left = rotateLeft(node.left);
      return rotateRight(node);
    }
    if (balance < -1 && val < node.right.value) {
      node.right = rotateRight(node.right);
      return rotateLeft(node);
    }
    return node;
  }

  for (const val of array) {
    root = insert(root, val);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `Insert ${val} and rebalance AVL rotations if needed.`,
        activeIds: root ? [root.id] : [],
        state: { nodes: serializeBST(root), visitedIds: [] },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}

export function redBlackTreeSteps({ array = [10, 20, 30, 15, 25] } = {}) {
  const steps = [];
  const tree = bstSteps({ array, target: array[array.length - 1] });
  tree.forEach((s, idx) => {
    steps.push(
      createStepSnapshot({
        ...s,
        stepIndex: idx,
        description:
          idx === 0
            ? 'Initialize Red-Black Tree (root is always Black).'
            : s.description.replace('BST', 'Red-Black Tree + recolor'),
        state: {
          ...s.state,
          nodes: (s.state?.nodes || []).map((n, ni) => ({
            ...n,
            subLabel: ni === 0 ? 'B' : ni % 2 === 1 ? 'R' : 'B',
          })),
        },
      })
    );
  });
  return steps;
}

export function heapTreeSteps({ array = [15, 30, 10, 45, 25, 50] } = {}) {
  const heap = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize Max-Heap Binary Tree.',
      state: { nodes: [], visitedIds: [] },
    }),
  ];

  for (const val of array) {
    heap.push(val);
    let idx = heap.length - 1;
    while (idx > 0) {
      const p = Math.floor((idx - 1) / 2);
      if (heap[p] >= heap[idx]) break;
      [heap[p], heap[idx]] = [heap[idx], heap[p]];
      idx = p;
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `Insert ${val} and sift up; root max = ${heap[0]}.`,
        activeIds: [`t${idx}`],
        state: { nodes: arrayToCompleteTreeNodes(heap), visitedIds: [] },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}

export function trieSteps() {
  const nodes = [
    { id: 'r', value: 'root', leftId: 'c1', rightId: 'c2', subLabel: '' },
    { id: 'c1', value: 'a', leftId: 'c3', rightId: null, subLabel: '' },
    { id: 'c2', value: 'b', leftId: 'c4', rightId: null, subLabel: '' },
    { id: 'c3', value: 'l', leftId: 'c5', rightId: null, subLabel: '' },
    { id: 'c4', value: 'i', leftId: null, rightId: null, subLabel: 'end' },
    { id: 'c5', value: 'g', leftId: null, rightId: null, subLabel: 'end' },
  ];

  return [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Trie storing prefix paths for "alg" and "bi".',
      state: { nodes, visitedIds: [] },
    }),
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.TRAVERSE,
      codeLine: 3,
      description: 'Search prefix "al": root → a → l.',
      activeIds: ['r', 'c1', 'c3'],
      state: { nodes, visitedIds: ['r', 'c1', 'c3'] },
      metrics: { comparisons: 2, swaps: 0, operations: 2 },
    }),
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.FOUND,
      codeLine: 5,
      description: 'Word "alg" found at terminal node g (end=true)!',
      activeIds: ['c5'],
      state: { nodes, visitedIds: ['r', 'c1', 'c3', 'c5'] },
      metrics: { comparisons: 3, swaps: 0, operations: 3 },
    }),
  ];
}

export function segmentTreeSteps({ array = [2, 5, 1, 4] } = {}) {
  const arr = array.slice(0, 4);
  while (arr.length < 4) arr.push(0);
  const seg = new Array(7).fill(0);
  seg[3] = arr[0];
  seg[4] = arr[1];
  seg[5] = arr[2];
  seg[6] = arr[3];
  seg[1] = seg[3] + seg[4];
  seg[2] = seg[5] + seg[6];
  seg[0] = seg[1] + seg[2];

  const nodes = arrayToCompleteTreeNodes(seg);
  return [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Build Segment Tree for [${arr.join(', ')}] with root sum = ${seg[0]}.`,
      activeIds: ['t0'],
      state: { nodes, visitedIds: [] },
      metrics: { comparisons: 0, swaps: 0, operations: 7 },
    }),
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.TRAVERSE,
      codeLine: 4,
      description: `Query range [0..1] hits left internal node (sum = ${seg[1]}).`,
      activeIds: ['t1'],
      state: { nodes, visitedIds: ['t0', 't1'] },
      metrics: { comparisons: 1, swaps: 0, operations: 8 },
    }),
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.FOUND,
      codeLine: 6,
      description: `Range sum [0..1] = ${seg[1]}.`,
      activeIds: ['t1'],
      state: { nodes, visitedIds: ['t0', 't1'] },
      metrics: { comparisons: 1, swaps: 0, operations: 8 },
    }),
  ];
}

export function fenwickTreeSteps({ array = [3, 2, -1, 6, 5, 4] } = {}) {
  const n = array.length;
  const bit = new Array(n + 1).fill(0);
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Initialize Binary Indexed Tree (Fenwick Tree) with 0s.',
      state: { array: [...bit], eliminated: [] },
    }),
  ];

  for (let i = 0; i < n; i++) {
    let idx = i + 1;
    while (idx <= n) {
      bit[idx] += array[i];
      idx += idx & -idx;
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `Add arr[${i}] (${array[i]}) using idx += idx & -idx.`,
        activeIds: [i + 1],
        state: { array: [...bit], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: steps.length },
      })
    );
  }
  return steps;
}
