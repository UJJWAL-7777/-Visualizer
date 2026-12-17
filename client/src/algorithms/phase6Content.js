export const PHASE6_CONTENT = {
  factorial: {
    definition: 'Computes n! recursively using n * factorial(n - 1) until reaching the base case n <= 1.',
    useCases: ['Combinatorics', 'Call stack visualization', 'Divide-and-conquer intuition'],
    prerequisites: ['Functions', 'Base Cases'],
    advantages: ['Direct mathematical definition'],
    disadvantages: ['O(n) call stack space vs O(1) iterative loop'],
    commonMistakes: ['Missing base case if (n <= 1) return 1'],
    related: ['fibonacci-recursion', 'subsets'],
    code: {
      pseudocode: `function fact(n):
  if n <= 1: return 1
  return n * fact(n - 1)`,
      cpp: `int fact(int n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}`,
      java: `int fact(int n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}`,
      python: `def fact(n):
  if n <= 1: return 1
  return n * fact(n - 1)`,
      javascript: `function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}`,
    },
  },
  'fibonacci-recursion': {
    definition: 'Computes the nth Fibonacci number by branching into fib(n-1) + fib(n-2), illustrating overlapping subproblems.',
    useCases: ['Demonstrating exponential recursion trees', 'Motivating Dynamic Programming'],
    prerequisites: ['Recursion'],
    advantages: ['Simple 2-line definition'],
    disadvantages: ['Exponential O(2^n) time without memoization'],
    commonMistakes: ['Forgetting base cases n == 0 and n == 1'],
    related: ['fibonacci-dp', 'factorial'],
    code: {
      pseudocode: `function fib(n):
  if n <= 1: return n
  return fib(n - 1) + fib(n - 2)`,
      cpp: `int fib(int n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
      java: `int fib(int n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
      python: `def fib(n):
  if n <= 1: return n
  return fib(n - 1) + fib(n - 2)`,
      javascript: `function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
    },
  },
  subsets: {
    definition: 'Generates all 2^n subsets (power set) by deciding at each element whether to include or exclude it.',
    useCases: ['Combinatorial search', 'Feature subset selection'],
    prerequisites: ['Recursion', 'Backtracking'],
    advantages: ['Generates all 2^n combinations cleanly'],
    disadvantages: ['Exponential O(n · 2^n) output size'],
    commonMistakes: ['Mutating shared subset array without copying or popping'],
    related: ['permutations', 'n-queens'],
    code: {
      pseudocode: `function subsets(i, curr):
  if i == n: output.add(copy(curr)); return
  curr.push(arr[i]); subsets(i + 1, curr)
  curr.pop(); subsets(i + 1, curr)`,
      cpp: `void subsets(int i, vector<int>& arr, vector<int>& curr) {
  if (i == (int)arr.size()) { res.push_back(curr); return; }
  curr.push_back(arr[i]); subsets(i + 1, arr, curr);
  curr.pop_back(); subsets(i + 1, arr, curr);
}`,
      java: `// Include/exclude backtracking for subsets`,
      python: `def subsets(i, arr, curr, res):
  if i == len(arr): res.append(curr[:]); return
  curr.append(arr[i]); subsets(i + 1, arr, curr, res)
  curr.pop(); subsets(i + 1, arr, curr, res)`,
      javascript: `function subsets(i, arr, curr, res) {
  if (i === arr.length) { res.push([...curr]); return; }
  curr.push(arr[i]); subsets(i + 1, arr, curr, res);
  curr.pop(); subsets(i + 1, arr, curr, res);
}`,
    },
  },
  permutations: {
    definition: 'Generates all n! orderings of an array by swapping or choosing unused elements at each depth.',
    useCases: ['TSP brute force', 'Anagram generation', 'Scheduling permutations'],
    prerequisites: ['Recursion', 'Backtracking'],
    advantages: ['Explores every distinct ordering'],
    disadvantages: ['O(n · n!) factorial complexity'],
    commonMistakes: ['Forgetting to unmark used elements during backtrack'],
    related: ['subsets', 'n-queens'],
    code: {
      pseudocode: `function permute(curr, used):
  if curr.size == n: res.add(copy(curr)); return
  for i from 0 to n - 1:
    if not used[i]:
      used[i] = true; curr.push(arr[i])
      permute(curr, used)
      curr.pop(); used[i] = false`,
      cpp: `// Backtracking permutations`,
      java: `// Backtracking permutations`,
      python: `# Backtracking permutations`,
      javascript: `// Backtracking permutations`,
    },
  },
  'n-queens': {
    definition: 'Places N queens on an N×N chessboard row by row so no two share a column or diagonal.',
    useCases: ['Constraint satisfaction problems', 'Backtracking pruning benchmark'],
    prerequisites: ['Recursion', 'Backtracking', '2D Grids'],
    advantages: ['Prunes invalid branches early'],
    disadvantages: ['Exponential O(N!) worst case'],
    commonMistakes: ['Checking only columns and forgetting anti-diagonals'],
    related: ['sudoku-solver', 'rat-in-a-maze'],
    code: {
      pseudocode: `function solve(row):
  if row == N: return true
  for col from 0 to N - 1:
    if isSafe(row, col):
      board[row][col] = 'Q'
      if solve(row + 1): return true
      board[row][col] = '.'`,
      cpp: `bool solve(int row, int n, vector<string>& board) {
  if (row == n) return true;
  for (int col = 0; col < n; col++) {
    if (isSafe(row, col, board)) {
      board[row][col] = 'Q';
      if (solve(row + 1, n, board)) return true;
      board[row][col] = '.';
    }
  }
  return false;
}`,
      java: `// N-Queens backtracking`,
      python: `# N-Queens backtracking`,
      javascript: `// N-Queens backtracking`,
    },
  },
  'sudoku-solver': {
    definition: 'Fills empty Sudoku cells using backtracking while enforcing row, column, and sub-box uniqueness.',
    useCases: ['Constraint satisfaction', 'Puzzle solvers'],
    prerequisites: ['Backtracking', '2D Matrices'],
    advantages: ['Guaranteed to find valid solution if one exists'],
    disadvantages: ['Slow on adversarial puzzles without constraint propagation'],
    commonMistakes: ['Wrong sub-box index formula'],
    related: ['n-queens', 'word-search'],
    code: {
      pseudocode: `for each empty cell (r, c):
  for val in 1..N:
    if valid(r, c, val):
      board[r][c] = val
      if solve(): return true
      board[r][c] = empty`,
      cpp: `// Sudoku backtracking solver`,
      java: `// Sudoku backtracking solver`,
      python: `# Sudoku backtracking solver`,
      javascript: `// Sudoku backtracking solver`,
    },
  },
  'rat-in-a-maze': {
    definition: 'Explores 4-directional paths through a blocked grid from top-left to bottom-right using backtracking.',
    useCases: ['Robot pathfinding', 'Grid DFS with obstacle avoidance'],
    prerequisites: ['DFS', 'Backtracking'],
    advantages: ['Finds valid path with O(N²) visited state'],
    disadvantages: ['Does not guarantee shortest path (use BFS for shortest)'],
    commonMistakes: ['Not unmarking cell on backtrack when enumerating all paths'],
    related: ['word-search', 'dfs'],
    code: {
      pseudocode: `dfs(r, c):
  if outOfBounds or blocked or visited: return false
  if (r, c) == target: return true
  mark visited; try 4 directions; unmark on backtrack`,
      cpp: `// Rat in a Maze DFS backtracking`,
      java: `// Rat in a Maze DFS backtracking`,
      python: `# Rat in a Maze DFS backtracking`,
      javascript: `// Rat in a Maze DFS backtracking`,
    },
  },
  'word-search': {
    definition: 'Searches for a target word in a 2D character grid by matching adjacent letters with backtracking.',
    useCases: ['Boggle / crossword solvers', '2D pattern matching'],
    prerequisites: ['DFS', 'Backtracking'],
    advantages: ['In-place visited marking uses O(L) stack space'],
    disadvantages: ['O(M · N · 4^L) worst case'],
    commonMistakes: ['Reusing the same grid cell twice in one word path'],
    related: ['rat-in-a-maze', 'trie'],
    code: {
      pseudocode: `search(r, c, idx):
  if idx == word.len: return true
  if board[r][c] != word[idx]: return false
  mark (r, c); try 4 neighbors; unmark (r, c)`,
      cpp: `// Word Search 2D backtracking`,
      java: `// Word Search 2D backtracking`,
      python: `# Word Search 2D backtracking`,
      javascript: `// Word Search 2D backtracking`,
    },
  },
  'fibonacci-dp': {
    definition: 'Computes Fibonacci numbers bottom-up in O(n) by storing previously computed subproblem results.',
    useCases: ['Introduction to Dynamic Programming tabulation'],
    prerequisites: ['Fibonacci Recursion', 'Arrays'],
    advantages: ['Reduces O(2^n) to O(n) linear time'],
    disadvantages: ['O(n) table space (can be optimized to O(1))'],
    commonMistakes: ['Off-by-one array allocation of size n instead of n + 1'],
    related: ['fibonacci-recursion', 'climbing-stairs'],
    code: {
      pseudocode: `dp[0] = 0, dp[1] = 1
for i from 2 to n:
  dp[i] = dp[i - 1] + dp[i - 2]
return dp[n]`,
      cpp: `int fibDP(int n) {
  vector<int> dp(n + 1, 0);
  dp[1] = 1;
  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
      java: `// Bottom-up Fibonacci DP`,
      python: `def fib_dp(n):
  dp = [0, 1] + [0] * (n - 1)
  for i in range(2, n + 1): dp[i] = dp[i - 1] + dp[i - 2]
  return dp[n]`,
      javascript: `function fibDP(n) {
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
  return dp[n];
}`,
    },
  },
  'climbing-stairs': {
    definition: 'Counts distinct ways to reach step n taking 1 or 2 steps at a time: ways[i] = ways[i-1] + ways[i-2].',
    useCases: ['Combinatorial step counting', '1D DP transition practice'],
    prerequisites: ['Fibonacci DP'],
    advantages: ['O(n) time'],
    disadvantages: ['None'],
    commonMistakes: ['Setting ways[0] = 0 instead of 1'],
    related: ['fibonacci-dp', 'coin-change'],
    code: {
      pseudocode: `ways[0] = 1, ways[1] = 1
for i from 2 to n:
  ways[i] = ways[i - 1] + ways[i - 2]`,
      cpp: `// Climbing Stairs 1D DP`,
      java: `// Climbing Stairs 1D DP`,
      python: `# Climbing Stairs 1D DP`,
      javascript: `// Climbing Stairs 1D DP`,
    },
  },
  'zero-one-knapsack': {
    definition: 'Maximizes total value within capacity W when each item can be chosen at most once (0 or 1 times).',
    useCases: ['Budget allocation', 'Cargo loading', 'Subset Sum'],
    prerequisites: ['2D Arrays', 'Recursion'],
    advantages: ['Exact optimal solution in pseudo-polynomial O(nW) time'],
    disadvantages: ['O(nW) space/time grows with capacity W'],
    commonMistakes: ['Iterating capacity forward in 1D space optimization (turns it into Unbounded Knapsack)'],
    related: ['unbounded-knapsack', 'coin-change'],
    code: {
      pseudocode: `for i from 1 to n:
  for w from 1 to W:
    if wt[i-1] <= w:
      dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i-1][w - wt[i-1]])
    else: dp[i][w] = dp[i-1][w]`,
      cpp: `// 0/1 Knapsack 2D DP`,
      java: `// 0/1 Knapsack 2D DP`,
      python: `# 0/1 Knapsack 2D DP`,
      javascript: `// 0/1 Knapsack 2D DP`,
    },
  },
  'unbounded-knapsack': {
    definition: 'Maximizes value within capacity W when unlimited copies of each item are available.',
    useCases: ['Rod cutting', 'Coin change ways', 'Resource packing'],
    prerequisites: ['0/1 Knapsack'],
    advantages: ['Allows item reuse via same-row transition dp[i][w - wt]'],
    disadvantages: ['Pseudo-polynomial O(nW)'],
    commonMistakes: ['Using dp[i-1][w - wt] instead of dp[i][w - wt]'],
    related: ['zero-one-knapsack', 'coin-change'],
    code: {
      pseudocode: `dp[i][w] = max(dp[i-1][w], val[i-1] + dp[i][w - wt[i-1]])`,
      cpp: `// Unbounded Knapsack DP`,
      java: `// Unbounded Knapsack DP`,
      python: `# Unbounded Knapsack DP`,
      javascript: `// Unbounded Knapsack DP`,
    },
  },
  'coin-change': {
    definition: 'Finds the minimum number of coins needed to make a target amount using 1D Dynamic Programming.',
    useCases: ['Currency change optimization', 'Minimum steps problems'],
    prerequisites: ['1D DP', 'Unbounded Knapsack'],
    advantages: ['O(amount · #coins) time and O(amount) space'],
    disadvantages: ['Greedy fails on arbitrary coin denominations; DP is required'],
    commonMistakes: ['Using greedy largest-coin-first which fails on [1, 3, 4] for target 6'],
    related: ['unbounded-knapsack', 'climbing-stairs'],
    code: {
      pseudocode: `dp[0] = 0; dp[1..amount] = INF
for a from 1 to amount:
  for coin in coins:
    if a >= coin: dp[a] = min(dp[a], dp[a - coin] + 1)`,
      cpp: `// Coin Change 1D DP`,
      java: `// Coin Change 1D DP`,
      python: `# Coin Change 1D DP`,
      javascript: `// Coin Change 1D DP`,
    },
  },
  lcs: {
    definition: 'Finds the longest subsequence common to two strings using a 2D DP table.',
    useCases: ['Git diff / file comparison', 'DNA sequence alignment'],
    prerequisites: ['2D DP', 'Strings'],
    advantages: ['O(n · m) exact optimal subsequence'],
    disadvantages: ['O(n · m) space without rolling array optimization'],
    commonMistakes: ['Confusing subsequence (non-contiguous) with substring (contiguous)'],
    related: ['lis', 'grid-dp'],
    code: {
      pseudocode: `if s1[i-1] == s2[j-1]: dp[i][j] = 1 + dp[i-1][j-1]
else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])`,
      cpp: `// LCS 2D DP`,
      java: `// LCS 2D DP`,
      python: `# LCS 2D DP`,
      javascript: `// LCS 2D DP`,
    },
  },
  lis: {
    definition: 'Finds the length of the longest strictly increasing subsequence in an array.',
    useCases: ['Patience sorting', 'Box stacking / Russian doll envelopes'],
    prerequisites: ['1D DP'],
    advantages: ['Clear O(n²) DP transition; optimizable to O(n log n) with binary search'],
    disadvantages: ['O(n²) basic DP'],
    commonMistakes: ['Returning dp[n-1] instead of max(dp)'],
    related: ['lcs', 'binary-search'],
    code: {
      pseudocode: `dp[0..n-1] = 1
for i from 1 to n - 1:
  for j from 0 to i - 1:
    if arr[j] < arr[i]: dp[i] = max(dp[i], dp[j] + 1)
return max(dp)`,
      cpp: `// LIS O(n^2) DP`,
      java: `// LIS O(n^2) DP`,
      python: `# LIS O(n^2) DP`,
      javascript: `// LIS O(n^2) DP`,
    },
  },
  'matrix-chain-multiplication': {
    definition: 'Interval DP that finds the optimal parenthesization of matrix products to minimize scalar multiplications.',
    useCases: ['Compiler expression optimization', 'Polygon triangulation'],
    prerequisites: ['Interval DP', '2D Matrices'],
    advantages: ['Avoids catastrophic multiplication orders'],
    disadvantages: ['O(n³) time'],
    commonMistakes: ['Iterating i, j in wrong order instead of chain length len = 2..n'],
    related: ['lcs', 'grid-dp'],
    code: {
      pseudocode: `for len from 2 to n:
  for i from 0 to n - len:
    j = i + len - 1
    dp[i][j] = min over k in [i..j-1] of dp[i][k] + dp[k+1][j] + dims[i]*dims[k+1]*dims[j+1]`,
      cpp: `// Matrix Chain Interval DP`,
      java: `// Matrix Chain Interval DP`,
      python: `# Matrix Chain Interval DP`,
      javascript: `// Matrix Chain Interval DP`,
    },
  },
  'grid-dp': {
    definition: 'Counts unique paths (or min path sum) in a 2D grid by combining top and left cell DP states.',
    useCases: ['Robot grid navigation', '2D edit/cost matrices'],
    prerequisites: ['2D Arrays'],
    advantages: ['O(R · C) time, O(C) rolling space'],
    disadvantages: ['Assumes DAG movement (e.g. only right/down)'],
    commonMistakes: ['Not initializing first row and first column to 1'],
    related: ['lcs', 'zero-one-knapsack'],
    code: {
      pseudocode: `for r from 0 to R - 1:
  for c from 0 to C - 1:
    dp[r][c] = 1 if (r==0 or c==0) else dp[r-1][c] + dp[r][c-1]`,
      cpp: `// Grid DP Unique Paths`,
      java: `// Grid DP Unique Paths`,
      python: `# Grid DP Unique Paths`,
      javascript: `// Grid DP Unique Paths`,
    },
  },
  'dp-on-trees': {
    definition: 'Computes optimal subtree states bottom-up via post-order DFS (e.g., House Robber III: [rob, skip]).',
    useCases: ['Tree independent set', 'Tree diameter & rerooting DP'],
    prerequisites: ['Binary Tree', 'Dynamic Programming'],
    advantages: ['Linear O(N) time over all tree nodes'],
    disadvantages: ['Requires careful state tuple design per node'],
    commonMistakes: ['Forgetting that skipping a node allows either robbing or skipping its children'],
    related: ['binary-tree', 'zero-one-knapsack'],
    code: {
      pseudocode: `dfs(node) returns (rob, skip):
  if !node: return (0, 0)
  L = dfs(node.left); R = dfs(node.right)
  rob = node.val + L.skip + R.skip
  skip = max(L) + max(R)
  return (rob, skip)`,
      cpp: `// DP on Trees (House Robber III)`,
      java: `// DP on Trees (House Robber III)`,
      python: `# DP on Trees (House Robber III)`,
      javascript: `// DP on Trees (House Robber III)`,
    },
  },
};
