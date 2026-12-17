import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function factorialSteps({ n = 4 } = {}) {
  const num = Math.max(1, Math.min(6, Number(n) || 4));
  const calls = [];
  const steps = [];
  let seq = 0;

  function solve(val, parentId) {
    const id = `f${seq++}`;
    const node = { id, label: `fact(${val})`, parentId };
    calls.push(node);

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 2,
        description: `Call fact(${val}).`,
        activeIds: [id],
        state: { calls: calls.map((c) => ({ ...c })) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );

    if (val <= 1) {
      node.result = 1;
      node.status = 'found';
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 2,
          description: `Base case fact(${val}) returns 1.`,
          activeIds: [id],
          state: { calls: calls.map((c) => ({ ...c })) },
          metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
        })
      );
      return 1;
    }

    const sub = solve(val - 1, id);
    const res = val * sub;
    node.result = res;
    node.status = 'found';
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.BACKTRACK,
        codeLine: 3,
        description: `Return ${val} × ${sub} = ${res} from fact(${val}).`,
        activeIds: [id],
        state: { calls: calls.map((c) => ({ ...c })) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
    return res;
  }

  solve(num, null);
  return steps;
}

export function fibonacciRecursionSteps({ n = 4 } = {}) {
  const num = Math.max(1, Math.min(5, Number(n) || 4));
  const calls = [];
  const steps = [];
  let seq = 0;

  function fib(k, parentId) {
    const id = `fib${seq++}`;
    const node = { id, label: `fib(${k})`, parentId };
    calls.push(node);

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 2,
        description: `Call fib(${k}).`,
        activeIds: [id],
        state: { calls: calls.map((c) => ({ ...c })) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );

    if (k <= 1) {
      node.result = k;
      node.status = 'found';
      return k;
    }

    const left = fib(k - 1, id);
    const right = fib(k - 2, id);
    node.result = left + right;
    node.status = 'found';
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.BACKTRACK,
        codeLine: 3,
        description: `fib(${k}) = ${left} + ${right} = ${node.result}.`,
        activeIds: [id],
        state: { calls: calls.map((c) => ({ ...c })) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
    return node.result;
  }

  fib(num, null);
  return steps;
}

export function subsetsSteps({ array = [1, 2, 3] } = {}) {
  const arr = array.slice(0, 3);
  const calls = [];
  const steps = [];
  let seq = 0;

  function build(idx, current, parentId) {
    const id = `s${seq++}`;
    const label = `[${current.join(',')}]`;
    const node = { id, label, parentId, status: idx === arr.length ? 'found' : 'default' };
    calls.push(node);

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: idx === arr.length ? EVENT_TYPES.FOUND : EVENT_TYPES.VISIT,
        codeLine: idx === arr.length ? 2 : 4,
        description:
          idx === arr.length
            ? `Leaf subset formed: ${label}.`
            : `Decide include/exclude for ${arr[idx]} at ${label}.`,
        activeIds: [id],
        state: { calls: calls.map((c) => ({ ...c })) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );

    if (idx === arr.length) return;
    build(idx + 1, [...current, arr[idx]], id);
    build(idx + 1, [...current], id);
  }

  build(0, [], null);
  return steps;
}

export function permutationsSteps({ array = [1, 2, 3] } = {}) {
  const arr = array.slice(0, 3);
  const calls = [];
  const steps = [];
  let seq = 0;

  function permute(chosen, remaining, parentId) {
    const id = `p${seq++}`;
    const label = `[${chosen.join(',')}]`;
    const isLeaf = remaining.length === 0;
    calls.push({ id, label, parentId, status: isLeaf ? 'found' : 'default' });

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: isLeaf ? EVENT_TYPES.FOUND : EVENT_TYPES.VISIT,
        codeLine: isLeaf ? 2 : 4,
        description: isLeaf
          ? `Complete permutation: ${label}.`
          : `Branch from ${label} with remaining [${remaining.join(',')}].`,
        activeIds: [id],
        state: { calls: calls.map((c) => ({ ...c })) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );

    for (let i = 0; i < remaining.length; i++) {
      permute(
        [...chosen, remaining[i]],
        remaining.filter((_, idx) => idx !== i),
        id
      );
    }
  }

  permute([], arr, null);
  return steps;
}

export function nQueensSteps({ n = 4 } = {}) {
  const size = Math.max(4, Math.min(6, Number(n) || 4));
  const board = Array.from({ length: size }, () => Array(size).fill('·'));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Solve ${size}-Queens on a ${size}×${size} chessboard.`,
      state: { grid: board.map((r) => [...r]) },
    }),
  ];

  let solved = false;
  function isSafe(r, c) {
    for (let i = 0; i < r; i++) if (board[i][c] === 'Q') return false;
    for (let i = r - 1, j = c - 1; i >= 0 && j >= 0; i--, j--)
      if (board[i][j] === 'Q') return false;
    for (let i = r - 1, j = c + 1; i >= 0 && j < size; i--, j++)
      if (board[i][j] === 'Q') return false;
    return true;
  }

  function solve(row) {
    if (row === size) {
      solved = true;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 3,
          description: `All ${size} queens placed safely without attacking each other!`,
          state: { grid: board.map((r) => [...r]) },
          metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
        })
      );
      return true;
    }

    for (let col = 0; col < size; col++) {
      if (isSafe(row, col)) {
        board[row][col] = 'Q';
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.INSERT,
            codeLine: 5,
            description: `Place Queen at (${row}, ${col}).`,
            activeIds: [`${row}-${col}`],
            state: { grid: board.map((r) => [...r]) },
            metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
          })
        );
        if (solve(row + 1)) return true;
        board[row][col] = '·';
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.BACKTRACK,
            codeLine: 7,
            description: `Backtrack: remove Queen from (${row}, ${col}).`,
            activeIds: [`${row}-${col}`],
            state: { grid: board.map((r) => [...r]) },
            metrics: { comparisons: steps.length, swaps: 1, operations: steps.length },
          })
        );
      }
    }
    return false;
  }

  solve(0);
  if (!solved) {
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPLETE,
        description: `No solution for N = ${size}.`,
        state: { grid: board.map((r) => [...r]) },
      })
    );
  }
  return steps;
}

export function sudokuSolverSteps() {
  // 4x4 mini-Sudoku for crisp 3D grid readability
  const board = [
    [1, null, 3, 4],
    [3, 4, null, 2],
    [2, 1, 4, null],
    [null, 3, 2, 1],
  ];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: '4×4 Sudoku Solver: fill empty cells with digits 1–4 without row/col/box conflicts.',
      state: { grid: board.map((r) => [...r]) },
    }),
  ];

  const valid = (r, c, val) => {
    for (let i = 0; i < 4; i++) {
      if (board[r][i] === val || board[i][c] === val) return false;
    }
    const br = Math.floor(r / 2) * 2;
    const bc = Math.floor(c / 2) * 2;
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++)
        if (board[br + i][bc + j] === val) return false;
    return true;
  };

  function solve() {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (board[r][c] === null) {
          for (let val = 1; val <= 4; val++) {
            if (valid(r, c, val)) {
              board[r][c] = val;
              steps.push(
                createStepSnapshot({
                  stepIndex: steps.length,
                  type: EVENT_TYPES.INSERT,
                  codeLine: 5,
                  description: `Try ${val} at cell (${r}, ${c}).`,
                  activeIds: [`${r}-${c}`],
                  state: { grid: board.map((row) => [...row]) },
                  metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
                })
              );
              if (solve()) return true;
              board[r][c] = null;
              steps.push(
                createStepSnapshot({
                  stepIndex: steps.length,
                  type: EVENT_TYPES.BACKTRACK,
                  codeLine: 7,
                  description: `Backtrack cell (${r}, ${c}).`,
                  activeIds: [`${r}-${c}`],
                  state: { grid: board.map((row) => [...row]) },
                  metrics: { comparisons: steps.length, swaps: 1, operations: steps.length },
                })
              );
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  solve();
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 9,
      description: 'Sudoku solved!',
      state: { grid: board.map((row) => [...row]) },
      metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
    })
  );
  return steps;
}

export function ratInMazeSteps() {
  const maze = [
    [1, 0, 0, 0],
    [1, 1, 0, 1],
    [0, 1, 0, 0],
    [1, 1, 1, 1],
  ];
  const display = maze.map((r) => r.map((v) => (v === 0 ? 'X' : '·')));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Rat in a Maze: find path from (0,0) to (3,3). X = blocked wall.',
      activeIds: ['0-0'],
      state: { grid: display.map((r) => [...r]) },
    }),
  ];

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= 4 || c >= 4 || maze[r][c] === 0 || display[r][c] === '*') {
      return false;
    }
    display[r][c] = '*';
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 4,
        description: `Move to (${r}, ${c}).`,
        activeIds: [`${r}-${c}`],
        state: { grid: display.map((row) => [...row]) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );
    if (r === 3 && c === 3) return true;
    if (dfs(r + 1, c) || dfs(r, c + 1) || dfs(r - 1, c) || dfs(r, c - 1)) return true;
    display[r][c] = '·';
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.BACKTRACK,
        codeLine: 7,
        description: `Dead end at (${r}, ${c}) — backtrack.`,
        activeIds: [`${r}-${c}`],
        state: { grid: display.map((row) => [...row]) },
        metrics: { comparisons: steps.length, swaps: 1, operations: steps.length },
      })
    );
    return false;
  }

  dfs(0, 0);
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 9,
      description: 'Destination (3, 3) reached!',
      activeIds: ['3-3'],
      state: { grid: display.map((row) => [...row]) },
      metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
    })
  );
  return steps;
}

export function wordSearchSteps() {
  const board = [
    ['A', 'B', 'C', 'E'],
    ['S', 'F', 'C', 'S'],
    ['A', 'D', 'E', 'E'],
  ];
  const target = 'ABCCED';
  const path = [];
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Word Search for "${target}" in 3×4 character grid.`,
      state: { grid: board.map((r) => [...r]) },
    }),
  ];

  const visited = new Set();
  function search(r, c, idx) {
    if (idx === target.length) return true;
    if (r < 0 || c < 0 || r >= 3 || c >= 4) return false;
    const key = `${r}-${c}`;
    if (visited.has(key) || board[r][c] !== target[idx]) return false;

    visited.add(key);
    path.push(key);
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 4,
        description: `Matched '${target[idx]}' at (${r}, ${c}) [${idx + 1}/${target.length}].`,
        activeIds: [...path],
        state: { grid: board.map((row) => [...row]) },
        metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
      })
    );

    if (
      search(r + 1, c, idx + 1) ||
      search(r - 1, c, idx + 1) ||
      search(r, c + 1, idx + 1) ||
      search(r, c - 1, idx + 1)
    ) {
      return true;
    }

    visited.delete(key);
    path.pop();
    return false;
  }

  search(0, 0, 0);
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.FOUND,
      codeLine: 8,
      description: `Word "${target}" found in grid!`,
      activeIds: [...path],
      state: { grid: board.map((row) => [...row]) },
      metrics: { comparisons: steps.length, swaps: 0, operations: steps.length },
    })
  );
  return steps;
}
