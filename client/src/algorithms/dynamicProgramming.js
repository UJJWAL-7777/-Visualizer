import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function fibonacciDpSteps({ n = 7 } = {}) {
  const num = Math.max(2, Math.min(12, Number(n) || 7));
  const dp = new Array(num + 1).fill(0);
  dp[1] = 1;
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Bottom-Up Fibonacci DP: dp[0] = 0, dp[1] = 1.`,
      activeIds: [0, 1],
      state: { array: [...dp], eliminated: [] },
    }),
  ];

  for (let i = 2; i <= num; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `dp[${i}] = dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]}.`,
        activeIds: [i],
        pointers: { i },
        state: { array: [...dp], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: i - 1 },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 6,
      description: `Fibonacci(${num}) = ${dp[num]}.`,
      activeIds: [num],
      state: { array: [...dp], eliminated: [], foundIndex: num },
      metrics: { comparisons: 0, swaps: 0, operations: num - 1 },
    })
  );
  return steps;
}

export function climbingStairsSteps({ n = 6 } = {}) {
  const num = Math.max(2, Math.min(12, Number(n) || 6));
  const dp = new Array(num + 1).fill(0);
  dp[0] = 1;
  dp[1] = 1;
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Climbing Stairs: ways[0] = 1, ways[1] = 1.`,
      activeIds: [0, 1],
      state: { array: [...dp], eliminated: [] },
    }),
  ];

  for (let i = 2; i <= num; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 4,
        description: `ways[${i}] = ways[${i - 1}] + ways[${i - 2}] = ${dp[i]}.`,
        activeIds: [i],
        pointers: { i },
        state: { array: [...dp], eliminated: [] },
        metrics: { comparisons: 0, swaps: 0, operations: i - 1 },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 6,
      description: `Total distinct ways to climb ${num} stairs = ${dp[num]}.`,
      activeIds: [num],
      state: { array: [...dp], eliminated: [], foundIndex: num },
      metrics: { comparisons: 0, swaps: 0, operations: num - 1 },
    })
  );
  return steps;
}

export function zeroOneKnapsackSteps() {
  const weights = [1, 2, 3];
  const values = [6, 10, 12];
  const W = 5;
  const dp = Array.from({ length: weights.length + 1 }, () => Array(W + 1).fill(0));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `0/1 Knapsack: items w=[1,2,3], v=[6,10,12], capacity W=${W}.`,
      state: { grid: dp.map((r) => [...r]) },
    }),
  ];

  let ops = 0;
  for (let i = 1; i <= weights.length; i++) {
    for (let w = 1; w <= W; w++) {
      ops += 1;
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]]);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 5,
          description: `Item ${i} (w=${weights[i - 1]}, v=${values[i - 1]}), cap ${w} → dp[${i}][${w}] = ${dp[i][w]}.`,
          activeIds: [`${i}-${w}`],
          secondaryIds: [`${i - 1}-${w}`],
          state: { grid: dp.map((r) => [...r]) },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 8,
      description: `Maximum 0/1 Knapsack value = ${dp[weights.length][W]}.`,
      activeIds: [`${weights.length}-${W}`],
      state: { grid: dp.map((r) => [...r]) },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function unboundedKnapsackSteps() {
  const weights = [2, 3, 4];
  const values = [4, 7, 10];
  const W = 6;
  const dp = Array.from({ length: weights.length + 1 }, () => Array(W + 1).fill(0));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Unbounded Knapsack (unlimited item copies): w=[2,3,4], v=[4,7,10], W=${W}.`,
      state: { grid: dp.map((r) => [...r]) },
    }),
  ];

  let ops = 0;
  for (let i = 1; i <= weights.length; i++) {
    for (let w = 1; w <= W; w++) {
      ops += 1;
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(dp[i - 1][w], values[i - 1] + dp[i][w - weights[i - 1]]);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 5,
          description: `dp[${i}][${w}] = ${dp[i][w]} (can reuse item ${i}).`,
          activeIds: [`${i}-${w}`],
          state: { grid: dp.map((r) => [...r]) },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 8,
      description: `Maximum Unbounded Knapsack value = ${dp[weights.length][W]}.`,
      activeIds: [`${weights.length}-${W}`],
      state: { grid: dp.map((r) => [...r]) },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function coinChangeSteps({ array = [1, 3, 4], k = 6 } = {}) {
  const coins = array.filter((c) => c > 0);
  const amount = Math.max(1, Math.min(12, Number(k) || 6));
  const INF = amount + 1;
  const dp = new Array(amount + 1).fill(INF);
  dp[0] = 0;

  const format = () => dp.map((v) => (v >= INF ? '∞' : v));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Coin Change for amount = ${amount} with coins [${coins.join(', ')}].`,
      activeIds: [0],
      state: { array: format(), eliminated: [] },
    }),
  ];

  let ops = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      ops += 1;
      if (a - c >= 0 && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1;
      }
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `Amount ${a}: minimum coins = ${dp[a] >= INF ? '∞' : dp[a]}.`,
        activeIds: [a],
        pointers: { a },
        state: { array: format(), eliminated: [] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: `Minimum coins for amount ${amount} = ${dp[amount] >= INF ? -1 : dp[amount]}.`,
      activeIds: [amount],
      state: { array: format(), eliminated: [], foundIndex: amount },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function lcsSteps() {
  const s1 = 'ABCD';
  const s2 = 'ACDF';
  const dp = Array.from({ length: s1.length + 1 }, () => Array(s2.length + 1).fill(0));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Longest Common Subsequence of "${s1}" and "${s2}".`,
      state: { grid: dp.map((r) => [...r]) },
    }),
  ];

  let ops = 0;
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      ops += 1;
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = 1 + dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: s1[i - 1] === s2[j - 1] ? EVENT_TYPES.FOUND : EVENT_TYPES.INSERT,
          codeLine: s1[i - 1] === s2[j - 1] ? 4 : 5,
          description: `Compare '${s1[i - 1]}' vs '${s2[j - 1]}' → dp[${i}][${j}] = ${dp[i][j]}.`,
          activeIds: [`${i}-${j}`],
          state: { grid: dp.map((r) => [...r]) },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    }
  }
  return steps;
}

export function lisSteps({ array = [10, 9, 2, 5, 3, 7, 101, 18] } = {}) {
  const arr = [...array];
  const dp = new Array(arr.length).fill(1);
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize LIS dp[i] = 1 for all elements in [${arr.join(', ')}].`,
      state: { array: [...dp], eliminated: [] },
    }),
  ];

  let ops = 0;
  let best = 1;
  for (let i = 1; i < arr.length; i++) {
    for (let j = 0; j < i; j++) {
      ops += 1;
      if (arr[j] < arr[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    best = Math.max(best, dp[i]);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `For arr[${i}] = ${arr[i]}, LIS ending here = ${dp[i]} (max = ${best}).`,
        activeIds: [i],
        pointers: { i },
        state: { array: [...dp], eliminated: [] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: `Longest Increasing Subsequence length = ${best}.`,
      activeIds: [dp.indexOf(best)],
      state: { array: [...dp], eliminated: [], foundIndex: dp.indexOf(best) },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function matrixChainSteps({ array = [10, 30, 5, 60] } = {}) {
  const dims = array.slice(0, 5);
  const n = Math.max(2, dims.length - 1);
  const dp = Array.from({ length: n }, () => Array(n).fill(0));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Matrix Chain Multiplication for ${n} matrices with dims [${dims.join(', ')}].`,
      state: { grid: dp.map((r) => [...r]) },
    }),
  ];

  let ops = 0;
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1;
      dp[i][j] = Infinity;
      for (let k = i; k < j; k++) {
        ops += 1;
        const cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1];
        if (cost < dp[i][j]) dp[i][j] = cost;
      }
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 5,
          description: `Min cost for matrices [${i}..${j}] = ${dp[i][j]}.`,
          activeIds: [`${i}-${j}`],
          state: { grid: dp.map((r) => r.map((v) => (v === Infinity ? '∞' : v))) },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    }
  }
  return steps;
}

export function gridDpSteps() {
  const rows = 4;
  const cols = 4;
  const dp = Array.from({ length: rows }, () => Array(cols).fill(0));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Unique Paths Grid DP on a 4×4 grid from (0,0) to (3,3).',
      state: { grid: dp.map((r) => [...r]) },
    }),
  ];

  let ops = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ops += 1;
      dp[r][c] = r === 0 || c === 0 ? 1 : dp[r - 1][c] + dp[r][c - 1];
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: r === rows - 1 && c === cols - 1 ? EVENT_TYPES.FOUND : EVENT_TYPES.INSERT,
          codeLine: 4,
          description: `dp[${r}][${c}] = ${dp[r][c]} unique paths.`,
          activeIds: [`${r}-${c}`],
          state: { grid: dp.map((row) => [...row]) },
          metrics: { comparisons: 0, swaps: 0, operations: ops },
        })
      );
    }
  }
  return steps;
}

export function dpOnTreesSteps() {
  const nodes = [
    { id: 't1', value: 3, leftId: 't2', rightId: 't3', subLabel: '' },
    { id: 't2', value: 2, leftId: null, rightId: 't4', subLabel: '' },
    { id: 't3', value: 3, leftId: null, rightId: 't5', subLabel: '' },
    { id: 't4', value: 3, leftId: null, rightId: null, subLabel: 'rob=3' },
    { id: 't5', value: 1, leftId: null, rightId: null, subLabel: 'rob=1' },
  ];

  return [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'DP on Trees (House Robber III): compute [rob, skip] bottom-up from leaves.',
      state: { nodes, visitedIds: [] },
    }),
    createStepSnapshot({
      stepIndex: 1,
      type: EVENT_TYPES.VISIT,
      codeLine: 4,
      description: 'Subtree t2: rob(2) = 2, skip(2) = 3; Subtree t3: rob(3) = 3, skip(3) = 1.',
      activeIds: ['t2', 't3'],
      state: {
        nodes: nodes.map((n) =>
          n.id === 't2'
            ? { ...n, subLabel: '[2,3]' }
            : n.id === 't3'
            ? { ...n, subLabel: '[3,1]' }
            : n
        ),
        visitedIds: ['t4', 't5', 't2', 't3'],
      },
      metrics: { comparisons: 4, swaps: 0, operations: 4 },
    }),
    createStepSnapshot({
      stepIndex: 2,
      type: EVENT_TYPES.FOUND,
      codeLine: 7,
      description: 'Root (3): rob = 3 + 3 + 1 = 7, skip = 3 + 3 = 6 → Optimal = 7!',
      activeIds: ['t1'],
      state: {
        nodes: nodes.map((n) =>
          n.id === 't1' ? { ...n, subLabel: 'max=7' } : n
        ),
        visitedIds: ['t4', 't5', 't2', 't3', 't1'],
      },
      metrics: { comparisons: 6, swaps: 0, operations: 6 },
    }),
  ];
}
