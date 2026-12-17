export const PHASE7_CONTENT = {
  'activity-selection': {
    definition: 'Greedy algorithm selecting the maximum number of non-overlapping activities by always picking the earliest finish time.',
    useCases: ['Meeting room scheduling', 'CPU job scheduling'],
    prerequisites: ['Sorting', 'Greedy Choice Property'],
    advantages: ['Optimal O(n log n) time'],
    disadvantages: ['Does not handle weighted intervals (requires DP)'],
    commonMistakes: ['Sorting by start time or duration instead of finish time'],
    related: ['interval-scheduling', 'job-sequencing'],
    code: {
      pseudocode: `sort activities by end time
lastEnd = -INF
for act in activities:
  if act.start >= lastEnd: select(act); lastEnd = act.end`,
      cpp: `// Sort by end time and greedily pick non-overlapping`,
      java: `// Sort by end time and greedily pick non-overlapping`,
      python: `# Sort by end time and greedily pick non-overlapping`,
      javascript: `// Sort by end time and greedily pick non-overlapping`,
    },
  },
  'fractional-knapsack': {
    definition: 'Maximizes value within capacity W by taking items in decreasing order of value/weight ratio, allowing fractions.',
    useCases: ['Resource blending', 'Bandwidth allocation'],
    prerequisites: ['Sorting', 'Greedy Algorithms'],
    advantages: ['Optimal O(n log n) time'],
    disadvantages: ['Only valid when items are divisible (use DP for 0/1 Knapsack)'],
    commonMistakes: ['Sorting by value alone instead of value/weight ratio'],
    related: ['zero-one-knapsack', 'activity-selection'],
    code: {
      pseudocode: `sort items by value/weight descending
for item in items:
  take = min(item.weight, remainingCap)
  total += take * (item.value / item.weight)`,
      cpp: `// Fractional Knapsack greedy`,
      java: `// Fractional Knapsack greedy`,
      python: `# Fractional Knapsack greedy`,
      javascript: `// Fractional Knapsack greedy`,
    },
  },
  'job-sequencing': {
    definition: 'Schedules unit-time jobs with deadlines and profits to maximize total profit by assigning highest-profit jobs to latest free slots.',
    useCases: ['Deadline-constrained task scheduling'],
    prerequisites: ['Sorting', 'Greedy Algorithms'],
    advantages: ['Simple greedy slot allocation'],
    disadvantages: ['O(n²) naive slot search (O(n log n) with DSU)'],
    commonMistakes: ['Placing jobs at slot 0 instead of latest available slot ≤ deadline'],
    related: ['activity-selection', 'disjoint-set-union'],
    code: {
      pseudocode: `sort jobs by profit descending
for job in jobs:
  place in latest free slot <= job.deadline`,
      cpp: `// Job Sequencing with Deadlines`,
      java: `// Job Sequencing with Deadlines`,
      python: `# Job Sequencing with Deadlines`,
      javascript: `// Job Sequencing with Deadlines`,
    },
  },
  'huffman-coding': {
    definition: 'Constructs an optimal prefix-free binary tree for lossless data compression by merging lowest-frequency symbols.',
    useCases: ['ZIP / DEFLATE compression', 'JPEG / MP3 entropy coding'],
    prerequisites: ['Priority Queue', 'Binary Tree'],
    advantages: ['Optimal average code length among prefix-free codes'],
    disadvantages: ['Requires frequency table upfront (two-pass)'],
    commonMistakes: ['Assigning longer codes to frequent characters'],
    related: ['priority-queue', 'heap'],
    code: {
      pseudocode: `push all (freq, char) into minHeap
while minHeap.size > 1:
  a = popMin(), b = popMin()
  push(new Node(a.freq + b.freq, a, b))`,
      cpp: `// Huffman Tree with priority_queue`,
      java: `// Huffman Tree with PriorityQueue`,
      python: `# Huffman Tree with heapq`,
      javascript: `// Huffman Tree with Min-Heap`,
    },
  },
  'interval-scheduling': {
    definition: 'Selects maximum compatible non-overlapping intervals by sorting endpoints.',
    useCases: ['Calendar conflict resolution', 'Resource reservation'],
    prerequisites: ['Sorting'],
    advantages: ['O(n log n) optimal'],
    disadvantages: ['Unweighted intervals only'],
    commonMistakes: ['Sorting by interval length'],
    related: ['activity-selection'],
    code: {
      pseudocode: `sort intervals by end; pick earliest finishing compatible`,
      cpp: `// Interval Scheduling`,
      java: `// Interval Scheduling`,
      python: `# Interval Scheduling`,
      javascript: `// Interval Scheduling`,
    },
  },
  'kmp-algorithm': {
    definition: 'Linear-time O(n + m) pattern matching using a Longest Prefix Suffix (LPS) table to avoid re-scanning matched characters.',
    useCases: ['Text editors', 'DNA motif search'],
    prerequisites: ['Strings', 'Prefix/Suffix'],
    advantages: ['Guaranteed O(n + m) worst-case time'],
    disadvantages: ['Requires O(m) LPS preprocessing'],
    commonMistakes: ['Advancing text pointer i on mismatch when j > 0'],
    related: ['z-algorithm', 'rabin-karp'],
    code: {
      pseudocode: `while i < n:
  if pat[j] == txt[i]: i++; j++
  if j == m: found at i - j; j = lps[j - 1]
  else if pat[j] != txt[i]:
    if j != 0: j = lps[j - 1] else i++`,
      cpp: `// KMP Pattern Search in O(n + m)`,
      java: `// KMP Pattern Search in O(n + m)`,
      python: `# KMP Pattern Search in O(n + m)`,
      javascript: `// KMP Pattern Search in O(n + m)`,
    },
  },
  'rabin-karp': {
    definition: 'Uses a rolling hash function to compare pattern hash against text window hashes in O(1) per slide.',
    useCases: ['Plagiarism detection', 'Multi-pattern substring search'],
    prerequisites: ['Hashing', 'Sliding Window'],
    advantages: ['O(n + m) average time, great for multiple patterns'],
    disadvantages: ['O(n·m) worst case on hash collisions'],
    commonMistakes: ['Skipping exact string verification on hash match'],
    related: ['kmp-algorithm', 'hash-table-chaining'],
    code: {
      pseudocode: `compute pHash and initial window hash
for i from 0 to n - m:
  if wHash == pHash and txt[i..i+m-1] == pat: return i
  roll hash to next window`,
      cpp: `// Rabin-Karp rolling hash`,
      java: `// Rabin-Karp rolling hash`,
      python: `# Rabin-Karp rolling hash`,
      javascript: `// Rabin-Karp rolling hash`,
    },
  },
  'z-algorithm': {
    definition: 'Computes Z[i] = length of longest substring starting at i that matches a prefix of the string in O(n).',
    useCases: ['Pattern matching via pattern$text', 'String periodicity'],
    prerequisites: ['Strings'],
    advantages: ['Simpler than KMP while keeping O(n + m) worst-case time'],
    disadvantages: ['O(n + m) space for concatenated string'],
    commonMistakes: ['Incorrect Z-box [L, R] boundary updates'],
    related: ['kmp-algorithm', 'manacher-algorithm'],
    code: {
      pseudocode: `for i from 1 to n - 1:
  if i <= R: Z[i] = min(R - i + 1, Z[i - L])
  while s[Z[i]] == s[i + Z[i]]: Z[i]++
  if i + Z[i] - 1 > R: L = i; R = i + Z[i] - 1`,
      cpp: `// Z-Algorithm in O(n)`,
      java: `// Z-Algorithm in O(n)`,
      python: `# Z-Algorithm in O(n)`,
      javascript: `// Z-Algorithm in O(n)`,
    },
  },
  'manacher-algorithm': {
    definition: "Finds the longest palindromic substring in linear O(n) time by mirroring radii inside a palindrome center.",
    useCases: ['Palindrome analysis', 'Bioinformatics sequence symmetry'],
    prerequisites: ['Strings', 'Z-Algorithm intuition'],
    advantages: ['Optimal O(n) time vs O(n²) expand-around-center'],
    disadvantages: ['Requires sentinel transformation (#a#b#) for even lengths'],
    commonMistakes: ['Forgetting to map transformed radius back to original string indices'],
    related: ['z-algorithm', 'kmp-algorithm'],
    code: {
      pseudocode: `for i from 1 to n - 2:
  if i < R: P[i] = min(R - i, P[2*C - i])
  expand around i; update C, R if i + P[i] > R`,
      cpp: `// Manacher's O(n) Palindrome Algorithm`,
      java: `// Manacher's O(n) Palindrome Algorithm`,
      python: `# Manacher's O(n) Palindrome Algorithm`,
      javascript: `// Manacher's O(n) Palindrome Algorithm`,
    },
  },
  'string-matching': {
    definition: 'Slides the pattern across every position in the text and compares characters sequentially.',
    useCases: ['Small strings', 'Baseline comparison for KMP/Rabin-Karp'],
    prerequisites: ['Strings', 'Loops'],
    advantages: ['O(1) extra space, simple'],
    disadvantages: ['O(n·m) worst-case time'],
    commonMistakes: ['Looping past n - m'],
    related: ['kmp-algorithm', 'rabin-karp'],
    code: {
      pseudocode: `for i from 0 to n - m:
  if text[i..i+m-1] == pattern: return i`,
      cpp: `// Naive string matching`,
      java: `// Naive string matching`,
      python: `# Naive string matching`,
      javascript: `// Naive string matching`,
    },
  },
  'hash-table-chaining': {
    definition: 'Maps keys to array buckets using hash(key) % capacity, storing colliding keys in bucket chains.',
    useCases: ['Dictionaries / HashMaps', 'Caching', 'Database indexing'],
    prerequisites: ['Arrays', 'Linked Lists'],
    advantages: ['O(1) average insert, lookup, delete'],
    disadvantages: ['O(n) worst case if all keys hash to one bucket'],
    commonMistakes: ['Not resizing when load factor exceeds ~0.75'],
    related: ['collision-resolution', 'rabin-karp'],
    code: {
      pseudocode: `idx = abs(key) % capacity
table[idx].append(key)`,
      cpp: `// Hash table with separate chaining`,
      java: `// Hash table with separate chaining`,
      python: `# Hash table with separate chaining`,
      javascript: `// Hash table with separate chaining`,
    },
  },
  'collision-resolution': {
    definition: 'Resolves hash collisions via Open Addressing (Linear Probing: (h + step) % capacity).',
    useCases: ['Cache-friendly open-addressed hash maps (Python dict, Abseil flat_hash_map)'],
    prerequisites: ['Hash Tables'],
    advantages: ['Contiguous memory with high CPU cache locality'],
    disadvantages: ['Primary clustering under high load factor'],
    commonMistakes: ['Deleting directly without tombstone markers'],
    related: ['hash-table-chaining'],
    code: {
      pseudocode: `idx = key % cap
while table[idx] != empty:
  idx = (idx + 1) % cap
table[idx] = key`,
      cpp: `// Linear probing open addressing`,
      java: `// Linear probing open addressing`,
      python: `# Linear probing open addressing`,
      javascript: `// Linear probing open addressing`,
    },
  },
  'bitwise-operations': {
    definition: 'Manipulates individual bits using AND (&), OR (|), XOR (^), NOT (~), and bit shifts (<<, >>) in O(1).',
    useCases: ['Low-level flags', 'Fast power-of-2 math', 'Graphics & compression'],
    prerequisites: ['Binary Number System'],
    advantages: ['Single CPU cycle operations'],
    disadvantages: ['Operator precedence bugs if parentheses are omitted'],
    commonMistakes: ['Forgetting == binds tighter than & in C++/Java/JS'],
    related: ['xor-problems', 'bitmasking'],
    code: {
      pseudocode: `setBit(x, k): x | (1 << k)
clearBit(x, k): x & ~(1 << k)
toggleBit(x, k): x ^ (1 << k)`,
      cpp: `// Bitwise manipulation primitives`,
      java: `// Bitwise manipulation primitives`,
      python: `# Bitwise manipulation primitives`,
      javascript: `// Bitwise manipulation primitives`,
    },
  },
  'xor-problems': {
    definition: 'Uses XOR self-cancellation (a ^ a = 0, a ^ 0 = a) to find unique elements in O(n) time and O(1) space.',
    useCases: ['Single Number', 'Missing Number', 'Swap without temp'],
    prerequisites: ['Bitwise Operations'],
    advantages: ['O(1) space without hash sets'],
    disadvantages: ['Only applies to parity-based cancellation'],
    commonMistakes: ['Initializing accumulator to 1 instead of 0'],
    related: ['bitwise-operations', 'bitmasking'],
    code: {
      pseudocode: `acc = 0
for x in arr: acc ^= x
return acc`,
      cpp: `int singleNumber(vector<int>& nums) {
  int acc = 0;
  for (int x : nums) acc ^= x;
  return acc;
}`,
      java: `// XOR single number`,
      python: `# XOR single number`,
      javascript: `// XOR single number`,
    },
  },
  bitmasking: {
    definition: 'Encodes subsets or visited states as integers where bit i represents inclusion of element i.',
    useCases: ['Subset enumeration', 'TSP Held-Karp Bitmask DP', 'Permissions'],
    prerequisites: ['Bitwise Operations'],
    advantages: ['Compact O(1) set union/intersection via bitwise OR/AND'],
    disadvantages: ['Limited to n ≤ 30 or 64 elements'],
    commonMistakes: ['Integer overflow on 1 << 31 in 32-bit signed ints'],
    related: ['subsets', 'bitwise-operations'],
    code: {
      pseudocode: `for mask from 0 to (1 << n) - 1:
  for bit from 0 to n - 1:
    if (mask >> bit) & 1: include arr[bit]`,
      cpp: `// Bitmask subset enumeration`,
      java: `// Bitmask subset enumeration`,
      python: `# Bitmask subset enumeration`,
      javascript: `// Bitmask subset enumeration`,
    },
  },
  'disjoint-set-union': {
    definition: 'Maintains dynamic equivalence classes with O(α(n)) union and find using path compression and union by rank.',
    useCases: ["Kruskal's MST", 'Connected components', 'Offline dynamic connectivity'],
    prerequisites: ['Trees', 'Graphs'],
    advantages: ['Near-constant amortized time'],
    disadvantages: ['Does not support edge deletion natively'],
    commonMistakes: ['Skipping path compression'],
    related: ['union-find', 'kruskal'],
    code: {
      pseudocode: `find(x): parent[x] == x ? x : parent[x] = find(parent[x])
unite(a, b): attach smaller rank root under larger`,
      cpp: `// DSU with path compression & rank`,
      java: `// DSU with path compression & rank`,
      python: `# DSU with path compression & rank`,
      javascript: `// DSU with path compression & rank`,
    },
  },
  'sparse-table': {
    definition: 'Precomputes answers over power-of-2 intervals so idempotent Range Minimum Queries (RMQ) run in O(1) time.',
    useCases: ['Static RMQ', 'LCA via Euler tour + RMQ'],
    prerequisites: ['2D Arrays', 'Bitwise Operations'],
    advantages: ['True O(1) query time for min/max/gcd'],
    disadvantages: ['Static array only (no updates); O(n log n) space'],
    commonMistakes: ['Using Sparse Table for non-idempotent sum queries in O(1)'],
    related: ['segment-tree', 'lowest-common-ancestor'],
    code: {
      pseudocode: `st[k][i] = min(st[k-1][i], st[k-1][i + (1 << (k-1))])`,
      cpp: `// Sparse Table O(1) RMQ`,
      java: `// Sparse Table O(1) RMQ`,
      python: `# Sparse Table O(1) RMQ`,
      javascript: `// Sparse Table O(1) RMQ`,
    },
  },
  'lowest-common-ancestor': {
    definition: 'Finds the deepest node that is an ancestor of both u and v in O(log n) using Binary Lifting.',
    useCases: ['Tree distance queries', 'Version control merge base'],
    prerequisites: ['Binary Tree', 'DFS'],
    advantages: ['O(log n) per query after O(n log n) preprocessing'],
    disadvantages: ['O(n log n) ancestor table memory'],
    commonMistakes: ['Not equalizing depths of u and v before lifting together'],
    related: ['sparse-table', 'heavy-light-decomposition'],
    code: {
      pseudocode: `lift deeper node u to depth[v]
if u == v: return u
for k from LOG down to 0:
  if up[u][k] != up[v][k]: u = up[u][k]; v = up[v][k]
return up[u][0]`,
      cpp: `// Binary Lifting LCA`,
      java: `// Binary Lifting LCA`,
      python: `# Binary Lifting LCA`,
      javascript: `// Binary Lifting LCA`,
    },
  },
  'heavy-light-decomposition': {
    definition: 'Decomposes a tree into heavy and light chains so any path decomposes into O(log n) contiguous Segment Tree segments.',
    useCases: ['Dynamic path sum/max queries on trees'],
    prerequisites: ['Segment Tree', 'DFS', 'LCA'],
    advantages: ['Supports both tree path queries and updates in O(log² n)'],
    disadvantages: ['Higher implementation complexity'],
    commonMistakes: ['Querying in wrong chain order when head[u] vs head[v] differs'],
    related: ['segment-tree', 'lowest-common-ancestor'],
    code: {
      pseudocode: `dfsSize(u): pick heaviest child
dfsHLD(u, head): assign contiguous pos[] along heavy chain
queryPath(u, v): jump chain heads via Segment Tree`,
      cpp: `// Heavy-Light Decomposition`,
      java: `// Heavy-Light Decomposition`,
      python: `# Heavy-Light Decomposition`,
      javascript: `// Heavy-Light Decomposition`,
    },
  },
};
