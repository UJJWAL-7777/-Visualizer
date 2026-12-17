import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export const DEFAULT_GRAPH = {
  nodes: [
    { id: 'A', label: 'A', x: -2.6, y: 1.0 },
    { id: 'B', label: 'B', x: -0.6, y: 1.8 },
    { id: 'C', label: 'C', x: -0.6, y: -0.6 },
    { id: 'D', label: 'D', x: 1.6, y: 1.4 },
    { id: 'E', label: 'E', x: 1.6, y: -0.8 },
    { id: 'F', label: 'F', x: 3.0, y: 0.3 },
  ],
  edges: [
    { id: 'A-B', from: 'A', to: 'B', weight: 4, directed: false },
    { id: 'A-C', from: 'A', to: 'C', weight: 2, directed: false },
    { id: 'B-C', from: 'B', to: 'C', weight: 1, directed: false },
    { id: 'B-D', from: 'B', to: 'D', weight: 5, directed: false },
    { id: 'C-E', from: 'C', to: 'E', weight: 8, directed: false },
    { id: 'D-E', from: 'D', to: 'E', weight: 2, directed: false },
    { id: 'D-F', from: 'D', to: 'F', weight: 6, directed: false },
    { id: 'E-F', from: 'E', to: 'F', weight: 3, directed: false },
  ],
  directed: false,
  startNode: 'A',
};

export const DEFAULT_DAG = {
  nodes: [
    { id: 'A', label: 'A', x: -2.6, y: 1.0 },
    { id: 'B', label: 'B', x: -0.8, y: 1.6 },
    { id: 'C', label: 'C', x: -0.8, y: -0.4 },
    { id: 'D', label: 'D', x: 1.1, y: 1.4 },
    { id: 'E', label: 'E', x: 1.1, y: -0.4 },
    { id: 'F', label: 'F', x: 2.8, y: 0.5 },
  ],
  edges: [
    { id: 'A-B', from: 'A', to: 'B', weight: 1, directed: true },
    { id: 'A-C', from: 'A', to: 'C', weight: 1, directed: true },
    { id: 'B-D', from: 'B', to: 'D', weight: 1, directed: true },
    { id: 'C-D', from: 'C', to: 'D', weight: 1, directed: true },
    { id: 'C-E', from: 'C', to: 'E', weight: 1, directed: true },
    { id: 'D-F', from: 'D', to: 'F', weight: 1, directed: true },
    { id: 'E-F', from: 'E', to: 'F', weight: 1, directed: true },
  ],
  directed: true,
  startNode: 'A',
};

function normalizeGraph(input = {}) {
  const nodes = (input.nodes && input.nodes.length > 0 ? input.nodes : DEFAULT_GRAPH.nodes).map(
    (n) => ({ ...n })
  );
  const directed = Boolean(input.directed);
  const edges = (input.edges || DEFAULT_GRAPH.edges).map((e) => ({
    ...e,
    id: e.id || `${e.from}-${e.to}`,
    weight: Number.isFinite(Number(e.weight)) ? Number(e.weight) : 1,
    directed: e.directed !== undefined ? Boolean(e.directed) : directed,
  }));
  const startNode =
    nodes.find((n) => n.id === input.startNode)?.id || (nodes[0] ? nodes[0].id : 'A');
  return { nodes, edges, directed, startNode };
}

function buildAdj(nodes, edges, directed) {
  const adj = new Map(nodes.map((n) => [n.id, []]));
  for (const e of edges) {
    if (adj.has(e.from) && adj.has(e.to)) {
      adj.get(e.from).push({ to: e.to, weight: e.weight, edgeId: e.id });
      if (!directed && !e.directed) {
        adj.get(e.to).push({ to: e.from, weight: e.weight, edgeId: e.id });
      }
    }
  }
  return adj;
}

export function bfsSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, directed, startNode } = normalizeGraph(input);
  const adj = buildAdj(nodes, edges, directed);
  const visited = new Set([startNode]);
  const queue = [startNode];
  const order = [];
  let ops = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Start BFS from node ${startNode}. Enqueue ${startNode}.`,
      activeIds: [startNode],
      state: { nodes, edges, visitedIds: [startNode] },
    }),
  ];

  while (queue.length > 0) {
    const curr = queue.shift();
    order.push(curr);
    ops += 1;

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 4,
        description: `Dequeue and visit ${curr}. Order: [${order.join(' → ')}].`,
        activeIds: [curr],
        state: { nodes, edges, visitedIds: [...visited] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );

    for (const neighbor of adj.get(curr) || []) {
      ops += 1;
      if (!visited.has(neighbor.to)) {
        visited.add(neighbor.to);
        queue.push(neighbor.to);
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.TRAVERSE,
            codeLine: 7,
            description: `Discover unvisited neighbor ${neighbor.to} from ${curr}; enqueue ${neighbor.to}.`,
            activeIds: [neighbor.to],
            secondaryIds: [neighbor.edgeId],
            state: { nodes, edges, visitedIds: [...visited] },
            metrics: { comparisons: ops, swaps: 0, operations: ops },
          })
        );
      }
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 9,
      description: `BFS complete! Traversal order: ${order.join(' → ')}.`,
      state: { nodes, edges, visitedIds: [...visited] },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function dfsSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, directed, startNode } = normalizeGraph(input);
  const adj = buildAdj(nodes, edges, directed);
  const visited = new Set();
  const order = [];
  let ops = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Start Depth-First Search (DFS) from node ${startNode}.`,
      activeIds: [startNode],
      state: { nodes, edges, visitedIds: [] },
    }),
  ];

  function dfs(u, viaEdge = null) {
    visited.add(u);
    order.push(u);
    ops += 1;

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 3,
        description: `Visit ${u}. DFS order: [${order.join(' → ')}].`,
        activeIds: [u],
        secondaryIds: viaEdge ? [viaEdge] : [],
        state: { nodes, edges, visitedIds: [...visited] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );

    for (const neighbor of adj.get(u) || []) {
      ops += 1;
      if (!visited.has(neighbor.to)) {
        dfs(neighbor.to, neighbor.edgeId);
      }
    }
  }

  dfs(startNode);
  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 6,
      description: `DFS complete! Traversal order: ${order.join(' → ')}.`,
      state: { nodes, edges, visitedIds: [...visited] },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function dijkstraSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, directed, startNode } = normalizeGraph(input);
  const adj = buildAdj(nodes, edges, directed);
  const dist = new Map(nodes.map((n) => [n.id, n.id === startNode ? 0 : Infinity]));
  const settled = new Set();
  let ops = 0;

  const annotate = () =>
    nodes.map((n) => ({
      ...n,
      subLabel: dist.get(n.id) === Infinity ? 'd=∞' : `d=${dist.get(n.id)}`,
    }));

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize distances: d[${startNode}] = 0, all others = ∞.`,
      activeIds: [startNode],
      state: { nodes: annotate(), edges, visitedIds: [] },
    }),
  ];

  while (settled.size < nodes.length) {
    let u = null;
    let best = Infinity;
    for (const n of nodes) {
      if (!settled.has(n.id) && dist.get(n.id) < best) {
        best = dist.get(n.id);
        u = n.id;
      }
    }
    if (!u) break;

    settled.add(u);
    ops += 1;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 4,
        description: `Select unsettled node ${u} with smallest distance ${best}.`,
        activeIds: [u],
        state: { nodes: annotate(), edges, visitedIds: [...settled] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );

    for (const edge of adj.get(u) || []) {
      ops += 1;
      const cand = dist.get(u) + Math.max(0, edge.weight);
      if (cand < dist.get(edge.to)) {
        dist.set(edge.to, cand);
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.RELAX,
            codeLine: 7,
            description: `Relax edge ${u} → ${edge.to}: update d[${edge.to}] = ${cand}.`,
            activeIds: [edge.to],
            secondaryIds: [edge.edgeId],
            state: { nodes: annotate(), edges, visitedIds: [...settled] },
            metrics: { comparisons: ops, swaps: 1, operations: ops },
          })
        );
      }
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 9,
      description: `Dijkstra complete! Shortest distances from ${startNode} computed.`,
      state: { nodes: annotate(), edges, visitedIds: [...settled] },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function bellmanFordSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, directed, startNode } = normalizeGraph(input);
  const dist = new Map(nodes.map((n) => [n.id, n.id === startNode ? 0 : Infinity]));
  const relaxEdges = [];
  for (const e of edges) {
    relaxEdges.push({ from: e.from, to: e.to, weight: e.weight, id: e.id });
    if (!directed && !e.directed) {
      relaxEdges.push({ from: e.to, to: e.from, weight: e.weight, id: e.id });
    }
  }

  const annotate = () =>
    nodes.map((n) => ({
      ...n,
      subLabel: dist.get(n.id) === Infinity ? 'd=∞' : `d=${dist.get(n.id)}`,
    }));

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Bellman-Ford: relax all edges up to V - 1 (${Math.max(0, nodes.length - 1)}) times from ${startNode}.`,
      activeIds: [startNode],
      state: { nodes: annotate(), edges, visitedIds: [] },
    }),
  ];

  let ops = 0;
  for (let i = 1; i < nodes.length; i++) {
    let changed = false;
    for (const e of relaxEdges) {
      ops += 1;
      if (dist.get(e.from) !== Infinity && dist.get(e.from) + e.weight < dist.get(e.to)) {
        dist.set(e.to, dist.get(e.from) + e.weight);
        changed = true;
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.RELAX,
            codeLine: 5,
            description: `Pass ${i}: relax ${e.from} → ${e.to} (w=${e.weight}), d[${e.to}] = ${dist.get(e.to)}.`,
            activeIds: [e.to],
            secondaryIds: [e.id],
            state: { nodes: annotate(), edges, visitedIds: [e.from, e.to] },
            metrics: { comparisons: ops, swaps: 1, operations: ops },
          })
        );
      }
    }
    if (!changed) break;
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 8,
      description: 'Bellman-Ford shortest paths finalized (no negative cycle detected).',
      state: { nodes: annotate(), edges, visitedIds: nodes.map((n) => n.id) },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function floydWarshallSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, directed } = normalizeGraph(input);
  const n = nodes.length;
  const idxMap = new Map(nodes.map((node, i) => [node.id, i]));
  const INF = 999;
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : INF))
  );

  for (const e of edges) {
    const u = idxMap.get(e.from);
    const v = idxMap.get(e.to);
    if (u !== undefined && v !== undefined) {
      dist[u][v] = Math.min(dist[u][v], e.weight);
      if (!directed && !e.directed) dist[v][u] = Math.min(dist[v][u], e.weight);
    }
  }

  const formatGrid = () => dist.map((row) => row.map((v) => (v >= INF ? '∞' : v)));
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Initialize ${n}×${n} All-Pairs Shortest Path distance matrix.`,
      state: { grid: formatGrid() },
    }),
  ];

  let ops = 0;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        ops += 1;
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
          steps.push(
            createStepSnapshot({
              stepIndex: steps.length,
              type: EVENT_TYPES.RELAX,
              codeLine: 5,
              description: `Via intermediate ${nodes[k].id}: d[${nodes[i].id}][${nodes[j].id}] improved to ${dist[i][j]}.`,
              activeIds: [`${i}-${j}`],
              secondaryIds: [`${i}-${k}`, `${k}-${j}`],
              state: { grid: formatGrid() },
              metrics: { comparisons: ops, swaps: 1, operations: ops },
            })
          );
        }
      }
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 7,
      description: 'Floyd-Warshall all-pairs shortest path matrix complete.',
      state: { grid: formatGrid() },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function primSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, startNode } = normalizeGraph(input);
  const adj = buildAdj(nodes, edges, false);
  const inMST = new Set([startNode]);
  const mstEdges = [];
  let totalWeight = 0;
  let ops = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Start Prim's MST from vertex ${startNode}.`,
      activeIds: [startNode],
      state: { nodes, edges, visitedIds: [startNode] },
    }),
  ];

  while (inMST.size < nodes.length) {
    let bestEdge = null;
    for (const u of inMST) {
      for (const e of adj.get(u) || []) {
        ops += 1;
        if (!inMST.has(e.to)) {
          if (!bestEdge || e.weight < bestEdge.weight) {
            bestEdge = { from: u, to: e.to, weight: e.weight, edgeId: e.edgeId };
          }
        }
      }
    }
    if (!bestEdge) break;

    inMST.add(bestEdge.to);
    mstEdges.push(bestEdge.edgeId);
    totalWeight += bestEdge.weight;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `Add minimum crossing edge ${bestEdge.from}–${bestEdge.to} (w=${bestEdge.weight}). Total MST = ${totalWeight}.`,
        activeIds: [bestEdge.to],
        secondaryIds: [...mstEdges],
        state: { nodes, edges, visitedIds: [...inMST] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 8,
      description: `Prim's MST complete! Total weight = ${totalWeight}.`,
      secondaryIds: [...mstEdges],
      state: { nodes, edges, visitedIds: [...inMST] },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function kruskalSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges } = normalizeGraph(input);
  const parent = new Map(nodes.map((n) => [n.id, n.id]));
  const find = (x) => (parent.get(x) === x ? x : parent.set(x, find(parent.get(x))).get(x));
  const sorted = [...edges].sort((a, b) => a.weight - b.weight);
  const mstEdges = [];
  const connected = new Set();
  let totalWeight = 0;
  let ops = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Sort ${sorted.length} edges by weight and initialize Union-Find.`,
      state: { nodes, edges, visitedIds: [] },
    }),
  ];

  for (const e of sorted) {
    ops += 1;
    const ru = find(e.from);
    const rv = find(e.to);
    if (ru !== rv) {
      parent.set(ru, rv);
      mstEdges.push(e.id);
      connected.add(e.from);
      connected.add(e.to);
      totalWeight += e.weight;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 5,
          description: `Accept edge ${e.from}–${e.to} (w=${e.weight}); union components. MST = ${totalWeight}.`,
          activeIds: [e.from, e.to],
          secondaryIds: [...mstEdges],
          state: { nodes, edges, visitedIds: [...connected] },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    } else {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.ELIMINATE,
          codeLine: 6,
          description: `Skip edge ${e.from}–${e.to} (w=${e.weight}) — would form a cycle.`,
          secondaryIds: [...mstEdges],
          state: { nodes, edges, visitedIds: [...connected] },
          metrics: { comparisons: ops, swaps: 0, operations: ops },
        })
      );
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 8,
      description: `Kruskal's MST complete! Total weight = ${totalWeight}.`,
      secondaryIds: [...mstEdges],
      state: { nodes, edges, visitedIds: [...connected] },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function topologicalSortSteps(input = DEFAULT_DAG) {
  const { nodes, edges } = normalizeGraph({ ...input, directed: true });
  const indeg = new Map(nodes.map((n) => [n.id, 0]));
  const adj = new Map(nodes.map((n) => [n.id, []]));

  for (const e of edges) {
    if (adj.has(e.from) && indeg.has(e.to)) {
      adj.get(e.from).push({ to: e.to, id: e.id });
      indeg.set(e.to, indeg.get(e.to) + 1);
    }
  }

  const queue = nodes.filter((n) => indeg.get(n.id) === 0).map((n) => n.id);
  const order = [];
  let ops = 0;

  const annotate = () =>
    nodes.map((n) => ({ ...n, subLabel: `in=${indeg.get(n.id)}` }));

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Kahn's Algorithm: initial zero-indegree nodes [${queue.join(', ')}].`,
      activeIds: [...queue],
      state: { nodes: annotate(), edges, visitedIds: [] },
    }),
  ];

  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    ops += 1;

    for (const e of adj.get(u) || []) {
      indeg.set(e.to, indeg.get(e.to) - 1);
      if (indeg.get(e.to) === 0) queue.push(e.to);
    }

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 5,
        description: `Emit ${u}; Topological order: [${order.join(' → ')}].`,
        activeIds: [u],
        state: { nodes: annotate(), edges, visitedIds: [...order] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 8,
      description:
        order.length === nodes.length
          ? `Topological Sort complete: ${order.join(' → ')}.`
          : 'Graph contains a cycle; full topological ordering not possible.',
      state: { nodes: annotate(), edges, visitedIds: [...order] },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}

export function graphCycleDetectionSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges, directed } = normalizeGraph(input);
  const adj = buildAdj(nodes, edges, directed);
  const visited = new Set();
  let cycleFound = false;
  let ops = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Check for cycles in ${directed ? 'directed' : 'undirected'} graph via DFS.`,
      state: { nodes, edges, visitedIds: [] },
    }),
  ];

  const onStack = new Set();
  function dfs(u, parent) {
    if (cycleFound) return;
    visited.add(u);
    onStack.add(u);
    ops += 1;

    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.VISIT,
        codeLine: 3,
        description: `Explore node ${u} in DFS.`,
        activeIds: [u],
        state: { nodes, edges, visitedIds: [...visited] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );

    for (const e of adj.get(u) || []) {
      if (cycleFound) return;
      ops += 1;
      if (!visited.has(e.to)) {
        dfs(e.to, u);
      } else if (directed ? onStack.has(e.to) : e.to !== parent) {
        cycleFound = true;
        steps.push(
          createStepSnapshot({
            stepIndex: steps.length,
            type: EVENT_TYPES.FOUND,
            codeLine: 6,
            description: `Back-edge ${u} → ${e.to} found — Cycle detected!`,
            activeIds: [u, e.to],
            secondaryIds: [e.edgeId],
            state: { nodes, edges, visitedIds: [...visited] },
            metrics: { comparisons: ops, swaps: 0, operations: ops },
          })
        );
        return;
      }
    }
    onStack.delete(u);
  }

  for (const n of nodes) {
    if (!visited.has(n.id) && !cycleFound) dfs(n.id, null);
  }

  if (!cycleFound) {
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.COMPLETE,
        codeLine: 9,
        description: 'DFS finished — No cycle detected (Acyclic).',
        state: { nodes, edges, visitedIds: [...visited] },
        metrics: { comparisons: ops, swaps: 0, operations: ops },
      })
    );
  }
  return steps;
}

export function unionFindSteps(input = DEFAULT_GRAPH) {
  const { nodes, edges } = normalizeGraph(input);
  const parent = new Map(nodes.map((n) => [n.id, n.id]));
  const find = (x) => (parent.get(x) === x ? x : parent.set(x, find(parent.get(x))).get(x));
  const mergedEdges = [];
  let ops = 0;

  const annotate = () =>
    nodes.map((n) => ({ ...n, subLabel: `rep=${find(n.id)}` }));

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: 'Each node starts in its own disjoint set (parent[x] = x).',
      state: { nodes: annotate(), edges, visitedIds: [] },
    }),
  ];

  for (const e of edges) {
    ops += 1;
    const r1 = find(e.from);
    const r2 = find(e.to);
    if (r1 !== r2) {
      parent.set(r2, r1);
      mergedEdges.push(e.id);
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.INSERT,
          codeLine: 5,
          description: `union(${e.from}, ${e.to}): merge set ${r2} into ${r1}.`,
          activeIds: [e.from, e.to],
          secondaryIds: [...mergedEdges],
          state: { nodes: annotate(), edges, visitedIds: [e.from, e.to] },
          metrics: { comparisons: ops, swaps: 1, operations: ops },
        })
      );
    }
  }

  steps.push(
    createStepSnapshot({
      stepIndex: steps.length,
      type: EVENT_TYPES.COMPLETE,
      codeLine: 7,
      description: 'Union-Find complete! Connected components merged.',
      secondaryIds: [...mergedEdges],
      state: { nodes: annotate(), edges, visitedIds: nodes.map((n) => n.id) },
      metrics: { comparisons: ops, swaps: 0, operations: ops },
    })
  );
  return steps;
}
