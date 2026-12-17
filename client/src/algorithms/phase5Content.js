export const PHASE5_CONTENT = {
  bfs: {
    definition: 'Breadth-First Search explores a graph level by level using a FIFO queue, finding shortest paths in unweighted graphs.',
    useCases: ['Shortest path in unweighted graphs', 'Social network friend degrees', 'Web crawlers'],
    prerequisites: ['Queue', 'Graph Representation'],
    advantages: ['Guarantees shortest path (minimum edges) from source'],
    disadvantages: ['Higher memory usage O(V) for wide graphs'],
    commonMistakes: ['Marking nodes visited on dequeue instead of enqueue, causing duplicates'],
    related: ['dfs', 'dijkstra'],
    code: {
      pseudocode: `queue.push(start); visited.add(start)
while queue not empty:
  u = queue.popFront()
  for v in adj[u]:
    if v not in visited:
      visited.add(v); queue.push(v)`,
      cpp: `void bfs(int start, const vector<vector<int>>& adj) {
  vector<bool> vis(adj.size(), false);
  queue<int> q;
  vis[start] = true; q.push(start);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
      if (!vis[v]) { vis[v] = true; q.push(v); }
    }
  }
}`,
      java: `void bfs(int start, List<List<Integer>> adj) {
  boolean[] vis = new boolean[adj.size()];
  Queue<Integer> q = new ArrayDeque<>();
  vis[start] = true; q.offer(start);
  while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) {
      if (!vis[v]) { vis[v] = true; q.offer(v); }
    }
  }
}`,
      python: `def bfs(start, adj):
  vis = {start}
  q = deque([start])
  while q:
    u = q.popleft()
    for v in adj[u]:
      if v not in vis:
        vis.add(v); q.append(v)`,
      javascript: `function bfs(start, adj) {
  const vis = new Set([start]), q = [start];
  while (q.length) {
    const u = q.shift();
    for (const v of adj[u]) {
      if (!vis.has(v)) { vis.add(v); q.push(v); }
    }
  }
}`,
    },
  },
  dfs: {
    definition: 'Depth-First Search explores as far as possible along each branch before backtracking.',
    useCases: ['Cycle detection', 'Topological sorting', 'Connected components & maze solving'],
    prerequisites: ['Recursion / Stack', 'Graph Representation'],
    advantages: ['Low memory O(h) on deep sparse graphs', 'Foundation for tarjan/SCC'],
    disadvantages: ['Does not guarantee shortest path'],
    commonMistakes: ['Forgetting visited check on cyclic graphs causing stack overflow'],
    related: ['bfs', 'topological-sort', 'graph-cycle-detection'],
    code: {
      pseudocode: `function dfs(u):
  visited.add(u)
  for v in adj[u]:
    if v not in visited:
      dfs(v)`,
      cpp: `void dfs(int u, const vector<vector<int>>& adj, vector<bool>& vis) {
  vis[u] = true;
  for (int v : adj[u])
    if (!vis[v]) dfs(v, adj, vis);
}`,
      java: `void dfs(int u, List<List<Integer>> adj, boolean[] vis) {
  vis[u] = true;
  for (int v : adj.get(u))
    if (!vis[v]) dfs(v, adj, vis);
}`,
      python: `def dfs(u, adj, vis):
  vis.add(u)
  for v in adj[u]:
    if v not in vis: dfs(v, adj, vis)`,
      javascript: `function dfs(u, adj, vis = new Set()) {
  vis.add(u);
  for (const v of adj[u])
    if (!vis.has(v)) dfs(v, adj, vis);
}`,
    },
  },
  dijkstra: {
    definition: "Greedy single-source shortest path algorithm for graphs with non-negative edge weights.",
    useCases: ['GPS road navigation', 'Network packet routing (OSPF)'],
    prerequisites: ['Priority Queue', 'BFS'],
    advantages: ['Fast O((V + E) log V) with a min-heap'],
    disadvantages: ['Fails with negative edge weights (use Bellman-Ford instead)'],
    commonMistakes: ['Allowing negative weights or skipping stale heap entries check'],
    related: ['bellman-ford', 'prim', 'bfs'],
    code: {
      pseudocode: `dist[src] = 0; pq.push((0, src))
while pq not empty:
  (d, u) = pq.popMin()
  if d > dist[u]: continue
  for (v, w) in adj[u]:
    if dist[u] + w < dist[v]:
      dist[v] = dist[u] + w
      pq.push((dist[v], v))`,
      cpp: `vector<int> dijkstra(int n, int src, const vector<vector<pair<int,int>>>& adj) {
  vector<int> dist(n, INT_MAX);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  dist[src] = 0; pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u])
      if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
  }
  return dist;
}`,
      java: `// Dijkstra using PriorityQueue<int[]>`,
      python: `def dijkstra(n, src, adj):
  dist = [float('inf')] * n
  dist[src] = 0
  pq = [(0, src)]
  while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue
    for v, w in adj[u]:
      if d + w < dist[v]:
        dist[v] = d + w; heapq.heappush(pq, (dist[v], v))
  return dist`,
      javascript: `// Dijkstra shortest path with min-priority queue`,
    },
  },
  'bellman-ford': {
    definition: 'Computes single-source shortest paths by relaxing every edge V - 1 times, supporting negative edge weights.',
    useCases: ['Currency arbitrage detection', 'Distance-vector routing (RIP)'],
    prerequisites: ['Graphs', 'Edge Relaxation'],
    advantages: ['Handles negative weights and detects negative cycles'],
    disadvantages: ['Slower O(VE) than Dijkstra'],
    commonMistakes: ['Not running the V-th pass to detect negative-weight cycles'],
    related: ['dijkstra', 'floyd-warshall'],
    code: {
      pseudocode: `dist[src] = 0
repeat V - 1 times:
  for (u, v, w) in edges:
    if dist[u] + w < dist[v]:
      dist[v] = dist[u] + w`,
      cpp: `for (int i = 0; i < V - 1; i++)
  for (auto [u, v, w] : edges)
    if (dist[u] != INF && dist[u] + w < dist[v])
      dist[v] = dist[u] + w;`,
      java: `for (int i = 0; i < V - 1; i++)
  for (Edge e : edges)
    if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v])
      dist[e.v] = dist[e.u] + e.w;`,
      python: `for _ in range(V - 1):
  for u, v, w in edges:
    if dist[u] != inf and dist[u] + w < dist[v]:
      dist[v] = dist[u] + w`,
      javascript: `for (let i = 0; i < V - 1; i++)
  for (const [u, v, w] of edges)
    if (dist[u] !== Infinity && dist[u] + w < dist[v])
      dist[v] = dist[u] + w;`,
    },
  },
  'floyd-warshall': {
    definition: 'Dynamic programming algorithm that computes all-pairs shortest paths in a weighted graph in O(V³).',
    useCases: ['All-pairs routing tables', 'Transitive closure of a graph'],
    prerequisites: ['Dynamic Programming', 'Adjacency Matrix'],
    advantages: ['Simple 3-loop implementation; handles negative edges'],
    disadvantages: ['O(V³) time and O(V²) space — only practical for V ≤ ~400'],
    commonMistakes: ['Putting loop k inside i and j instead of outermost'],
    related: ['bellman-ford', 'dijkstra'],
    code: {
      pseudocode: `for k from 0 to V - 1:
  for i from 0 to V - 1:
    for j from 0 to V - 1:
      dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`,
      cpp: `for (int k = 0; k < V; k++)
  for (int i = 0; i < V; i++)
    for (int j = 0; j < V; j++)
      dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);`,
      java: `for (int k = 0; k < V; k++)
  for (int i = 0; i < V; i++)
    for (int j = 0; j < V; j++)
      dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);`,
      python: `for k in range(V):
  for i in range(V):
    for j in range(V):
      dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`,
      javascript: `for (let k = 0; k < V; k++)
  for (let i = 0; i < V; i++)
    for (let j = 0; j < V; j++)
      dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);`,
    },
  },
  prim: {
    definition: "Greedy Minimum Spanning Tree algorithm that grows a single tree by repeatedly adding the cheapest crossing edge.",
    useCases: ['Designing fiber/power/water networks', 'Cluster analysis'],
    prerequisites: ['Priority Queue', 'Greedy Algorithms'],
    advantages: ['Efficient on dense graphs'],
    disadvantages: ['Requires connected undirected graph for a single MST'],
    commonMistakes: ['Adding edges between two already-visited vertices'],
    related: ['kruskal', 'dijkstra'],
    code: {
      pseudocode: `inMST.add(start)
while |inMST| < V:
  pick min edge (u, v) with u in MST, v not in MST
  inMST.add(v); total += w`,
      cpp: `// Prim's MST with min-heap`,
      java: `// Prim's MST with PriorityQueue`,
      python: `# Prim's MST with heapq`,
      javascript: `// Prim's MST`,
    },
  },
  kruskal: {
    definition: 'Greedy MST algorithm that sorts all edges by weight and adds each edge that does not form a cycle via Union-Find.',
    useCases: ['Sparse network cabling', 'Image segmentation'],
    prerequisites: ['Sorting', 'Union-Find (DSU)'],
    advantages: ['Very fast O(E log E) on sparse graphs'],
    disadvantages: ['Requires sorting all edges upfront'],
    commonMistakes: ['Forgetting to check find(u) != find(v) before adding edge'],
    related: ['prim', 'union-find'],
    code: {
      pseudocode: `sort edges by weight ascending
for (u, v, w) in edges:
  if find(u) != find(v):
    union(u, v)
    mst.add((u, v, w))`,
      cpp: `sort(edges.begin(), edges.end());
for (auto [w, u, v] : edges)
  if (dsu.find(u) != dsu.find(v)) { dsu.unite(u, v); total += w; }`,
      java: `// Sort edges + DSU union`,
      python: `for w, u, v in sorted(edges):
  if find(u) != find(v):
    union(u, v); total += w`,
      javascript: `edges.sort((a, b) => a.weight - b.weight);
for (const e of edges) if (find(e.from) !== find(e.to)) union(e.from, e.to);`,
    },
  },
  'topological-sort': {
    definition: 'Linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every edge u → v, u comes before v.',
    useCases: ['Build systems & task scheduling', 'Course prerequisites', 'Package dependency resolution'],
    prerequisites: ['Directed Graphs', 'Queue / DFS'],
    advantages: ['Also detects cycles in directed graphs when order length < V'],
    disadvantages: ['Only exists for DAGs (acyclic directed graphs)'],
    commonMistakes: ['Running on an undirected graph or ignoring remaining nodes with indegree > 0'],
    related: ['dfs', 'graph-cycle-detection'],
    code: {
      pseudocode: `enqueue all nodes with indegree == 0
while queue not empty:
  u = queue.popFront(); output.append(u)
  for v in adj[u]:
    indegree[v]--
    if indegree[v] == 0: queue.push(v)`,
      cpp: `// Kahn's BFS Topological Sort`,
      java: `// Kahn's BFS Topological Sort`,
      python: `# Kahn's BFS Topological Sort`,
      javascript: `// Kahn's BFS Topological Sort`,
    },
  },
  'graph-cycle-detection': {
    definition: 'Detects back-edges during DFS (using recursion stack for directed graphs or parent tracking for undirected graphs).',
    useCases: ['Deadlock detection', 'Validating DAGs before topological sort'],
    prerequisites: ['DFS'],
    advantages: ['Linear O(V + E) time'],
    disadvantages: ['Directed vs undirected require different back-edge rules'],
    commonMistakes: ['Using undirected parent rule on a directed graph (misses cross vs back edges)'],
    related: ['dfs', 'topological-sort', 'union-find'],
    code: {
      pseudocode: `dfs(u):
  vis[u] = true; onStack[u] = true
  for v in adj[u]:
    if not vis[v]: dfs(v)
    else if onStack[v]: return CYCLE`,
      cpp: `// DFS cycle detection`,
      java: `// DFS cycle detection`,
      python: `# DFS cycle detection`,
      javascript: `// DFS cycle detection`,
    },
  },
  'union-find': {
    definition: 'Disjoint Set Union tracks partitioned components with near-O(1) find (path compression) and union operations.',
    useCases: ["Kruskal's MST", 'Dynamic connectivity', 'Number of islands / friend circles'],
    prerequisites: ['Arrays / Trees'],
    advantages: ['O(α(n)) amortized time per operation'],
    disadvantages: ['Cannot easily split/undo unions without rollback DSU'],
    commonMistakes: ['Omitting path compression or union by rank'],
    related: ['kruskal', 'disjoint-set-union'],
    code: {
      pseudocode: `find(x): return x if parent[x] == x else parent[x] = find(parent[x])
union(a, b): parent[find(b)] = find(a)`,
      cpp: `int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }`,
      java: `int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }`,
      python: `def find(x):
  if parent[x] != x: parent[x] = find(parent[x])
  return parent[x]`,
      javascript: `const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));`,
    },
  },
};
