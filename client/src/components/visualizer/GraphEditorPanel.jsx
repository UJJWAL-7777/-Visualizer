import { useEffect, useState } from 'react';
import { AlertCircle, GitBranch, Play, Plus, Shuffle, Trash2 } from 'lucide-react';

function layoutCircle(nodes) {
  const n = nodes.length;
  return nodes.map((node, idx) => {
    const angle = (idx / Math.max(1, n)) * Math.PI * 2 - Math.PI / 2;
    return {
      ...node,
      x: Number((Math.cos(angle) * 2.5).toFixed(2)),
      y: Number((Math.sin(angle) * 1.65).toFixed(2)),
    };
  });
}

export default function GraphEditorPanel({ config, onApplyInput }) {
  const [nodes, setNodes] = useState(config.defaultInput.nodes || []);
  const [edges, setEdges] = useState(config.defaultInput.edges || []);
  const [directed, setDirected] = useState(Boolean(config.defaultInput.directed));
  const [startNode, setStartNode] = useState(config.defaultInput.startNode || 'A');

  const [newNodeId, setNewNodeId] = useState('');
  const [edgeFrom, setEdgeFrom] = useState(nodes[0]?.id || 'A');
  const [edgeTo, setEdgeTo] = useState(nodes[1]?.id || 'B');
  const [edgeWeight, setEdgeWeight] = useState('4');
  const [error, setError] = useState('');

  useEffect(() => {
    const def = config.defaultInput;
    setNodes(def.nodes || []);
    setEdges(def.edges || []);
    setDirected(Boolean(def.directed));
    setStartNode(def.startNode || def.nodes?.[0]?.id || 'A');
    setEdgeFrom(def.nodes?.[0]?.id || '');
    setEdgeTo(def.nodes?.[1]?.id || def.nodes?.[0]?.id || '');
    setError('');
  }, [config]);

  const applyGraph = (nextNodes, nextEdges, nextDirected, nextStart) => {
    onApplyInput({
      nodes: nextNodes,
      edges: nextEdges.map((e) => ({ ...e, directed: nextDirected })),
      directed: nextDirected,
      startNode: nextStart,
    });
  };

  const handleAddNode = () => {
    setError('');
    const id = newNodeId.trim().toUpperCase();
    if (!id) {
      setError('Node label cannot be empty.');
      return;
    }
    if (id.length > 4) {
      setError('Node label must be 1 to 4 characters.');
      return;
    }
    if (nodes.some((n) => n.id === id)) {
      setError(`Node "${id}" already exists.`);
      return;
    }
    if (nodes.length >= 10) {
      setError('Maximum 10 nodes allowed for clear 3D visualization.');
      return;
    }

    const updated = layoutCircle([...nodes, { id, label: id }]);
    setNodes(updated);
    setNewNodeId('');
    if (!edgeFrom) setEdgeFrom(id);
    if (!edgeTo) setEdgeTo(id);
    applyGraph(updated, edges, directed, startNode);
  };

  const handleRemoveNode = (id) => {
    setError('');
    if (nodes.length <= 2) {
      setError('A graph must have at least 2 nodes.');
      return;
    }
    const nextNodes = layoutCircle(nodes.filter((n) => n.id !== id));
    const nextEdges = edges.filter((e) => e.from !== id && e.to !== id);
    const nextStart = startNode === id ? nextNodes[0].id : startNode;
    setNodes(nextNodes);
    setEdges(nextEdges);
    setStartNode(nextStart);
    if (edgeFrom === id) setEdgeFrom(nextNodes[0].id);
    if (edgeTo === id) setEdgeTo(nextNodes[1]?.id || nextNodes[0].id);
    applyGraph(nextNodes, nextEdges, directed, nextStart);
  };

  const handleAddEdge = () => {
    setError('');
    if (!edgeFrom || !edgeTo) {
      setError('Select both source and destination nodes.');
      return;
    }
    if (edgeFrom === edgeTo) {
      setError('Self-loops are not allowed in this editor.');
      return;
    }
    const w = Number(edgeWeight);
    if (!Number.isFinite(w) || !Number.isInteger(w)) {
      setError('Edge weight must be an integer.');
      return;
    }
    if (config.slug === 'dijkstra' && w < 0) {
      setError("Dijkstra's algorithm requires non-negative edge weights (≥ 0).");
      return;
    }
    const duplicate = edges.some((e) =>
      directed
        ? e.from === edgeFrom && e.to === edgeTo
        : (e.from === edgeFrom && e.to === edgeTo) || (e.from === edgeTo && e.to === edgeFrom)
    );
    if (duplicate) {
      setError(`Edge between ${edgeFrom} and ${edgeTo} already exists.`);
      return;
    }

    const nextEdges = [
      ...edges,
      { id: `${edgeFrom}-${edgeTo}-${Date.now()}`, from: edgeFrom, to: edgeTo, weight: w, directed },
    ];
    setEdges(nextEdges);
    applyGraph(nodes, nextEdges, directed, startNode);
  };

  const handleRemoveEdge = (edgeId) => {
    setError('');
    const nextEdges = edges.filter((e) => e.id !== edgeId);
    setEdges(nextEdges);
    applyGraph(nodes, nextEdges, directed, startNode);
  };

  const handleToggleDirected = () => {
    const nextDirected = !directed;
    setDirected(nextDirected);
    applyGraph(nodes, edges, nextDirected, startNode);
  };

  const handleRandomGraph = () => {
    setError('');
    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    const nextNodes = layoutCircle(labels.map((id) => ({ id, label: id })));
    const nextEdges = [];
    for (let i = 0; i < labels.length - 1; i++) {
      const w = Math.floor(Math.random() * 9) + 1;
      nextEdges.push({
        id: `${labels[i]}-${labels[i + 1]}`,
        from: labels[i],
        to: labels[i + 1],
        weight: w,
        directed,
      });
    }
    // Add 2 extra random cross-edges
    const pairs = [
      [0, 2],
      [1, 4],
      [2, 5],
    ];
    for (const [u, v] of pairs) {
      nextEdges.push({
        id: `${labels[u]}-${labels[v]}`,
        from: labels[u],
        to: labels[v],
        weight: Math.floor(Math.random() * 9) + 1,
        directed,
      });
    }
    setNodes(nextNodes);
    setEdges(nextEdges);
    setStartNode('A');
    applyGraph(nextNodes, nextEdges, directed, 'A');
  };

  return (
    <div className="glass-panel rounded-2xl p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <GitBranch className="w-4 h-4 text-teal-500" />
          <span>Interactive Graph Editor</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleDirected}
            className="btn-secondary py-1.5 px-3 text-xs"
          >
            Mode: {directed ? 'Directed' : 'Undirected'}
          </button>

          <label className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Start:</span>
            <select
              value={startNode}
              onChange={(e) => {
                setStartNode(e.target.value);
                applyGraph(nodes, edges, directed, e.target.value);
              }}
              aria-label="Start node"
              className="input-field w-auto py-1 px-2 text-xs"
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.id}
                </option>
              ))}
            </select>
          </label>

          <button type="button" onClick={handleRandomGraph} className="btn-secondary py-1.5 px-3 text-xs">
            <Shuffle className="w-3.5 h-3.5" />
            Random Graph
          </button>

          <button
            type="button"
            onClick={() => applyGraph(nodes, edges, directed, startNode)}
            className="btn-primary py-1.5 px-3.5 text-xs"
          >
            <Play className="w-3.5 h-3.5" />
            Run
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Nodes management */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={newNodeId}
              onChange={(e) => setNewNodeId(e.target.value)}
              placeholder="Node ID (e.g. G)"
              aria-label="New node label"
              className="input-field py-1.5 text-xs font-mono flex-1"
            />
            <button type="button" onClick={handleAddNode} className="btn-secondary py-1.5 px-3 text-xs">
              <Plus className="w-3.5 h-3.5" />
              Add Node
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {nodes.map((n) => (
              <span
                key={n.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/70 border border-slate-700 text-xs font-mono text-slate-200"
              >
                {n.id}
                <button
                  type="button"
                  onClick={() => handleRemoveNode(n.id)}
                  aria-label={`Remove node ${n.id}`}
                  className="text-slate-400 hover:text-rose-400"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Edges management */}
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <select
              value={edgeFrom}
              onChange={(e) => setEdgeFrom(e.target.value)}
              aria-label="Edge from node"
              className="input-field w-20 py-1.5 px-2 text-xs font-mono"
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.id}
                </option>
              ))}
            </select>
            <span className="self-center text-xs text-slate-400">{directed ? '→' : '—'}</span>
            <select
              value={edgeTo}
              onChange={(e) => setEdgeTo(e.target.value)}
              aria-label="Edge to node"
              className="input-field w-20 py-1.5 px-2 text-xs font-mono"
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.id}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={edgeWeight}
              onChange={(e) => setEdgeWeight(e.target.value)}
              aria-label="Edge weight"
              placeholder="Wt"
              className="input-field w-20 py-1.5 px-2 text-xs font-mono"
            />
            <button type="button" onClick={handleAddEdge} className="btn-secondary py-1.5 px-3 text-xs">
              <Plus className="w-3.5 h-3.5" />
              Add Edge
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
            {edges.map((e) => (
              <span
                key={e.id}
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-800/60 border border-slate-700 text-[11px] font-mono text-slate-300"
              >
                {e.from}
                {directed ? '→' : '–'}
                {e.to} ({e.weight})
                <button
                  type="button"
                  onClick={() => handleRemoveEdge(e.id)}
                  aria-label={`Remove edge ${e.from}-${e.to}`}
                  className="text-slate-400 hover:text-rose-400"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3 py-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
