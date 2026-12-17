import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';
import { EVENT_TYPES } from '../engine/events';
import GraphEditorPanel from '../components/visualizer/GraphEditorPanel';

const PHASE5_SLUGS = [
  'bfs',
  'dfs',
  'dijkstra',
  'bellman-ford',
  'floyd-warshall',
  'prim',
  'kruskal',
  'topological-sort',
  'graph-cycle-detection',
  'union-find',
];

describe('Phase 5 Graph Algorithms & Interactive Graph Editor', () => {
  it('registers all 10 Graph algorithms with valid step generators', () => {
    for (const slug of PHASE5_SLUGS) {
      const cfg = ALGORITHM_REGISTRY[slug];
      expect(cfg, `Missing registry entry for ${slug}`).toBeDefined();
      const steps = cfg.generateSteps(cfg.defaultInput);
      expect(steps.length).toBeGreaterThan(1);
    }
  });

  it('dijkstra computes exact shortest distance to F (13) on DEFAULT_GRAPH', () => {
    const cfg = ALGORITHM_REGISTRY.dijkstra;
    const steps = cfg.generateSteps(cfg.defaultInput);
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.COMPLETE);
    const nodeF = last.state.nodes.find((n) => n.id === 'F');
    expect(nodeF.subLabel).toBe('d=13');
  });

  it('kruskal computes MST total weight = 13 on DEFAULT_GRAPH', () => {
    const cfg = ALGORITHM_REGISTRY.kruskal;
    const steps = cfg.generateSteps(cfg.defaultInput);
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.COMPLETE);
    expect(last.description).toContain('13');
  });

  it('GraphEditorPanel validates duplicate nodes and negative weights for Dijkstra', () => {
    const onApply = vi.fn();
    render(<GraphEditorPanel config={ALGORITHM_REGISTRY.dijkstra} onApplyInput={onApply} />);

    // Duplicate node check
    fireEvent.change(screen.getByLabelText(/New node label/i), { target: { value: 'A' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Node/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/already exists/i);

    // Add valid node G
    fireEvent.change(screen.getByLabelText(/New node label/i), { target: { value: 'G' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Node/i }));
    expect(onApply).toHaveBeenCalled();

    // Negative weight check for Dijkstra
    fireEvent.change(screen.getByLabelText(/Edge from node/i), { target: { value: 'A' } });
    fireEvent.change(screen.getByLabelText(/Edge to node/i), { target: { value: 'G' } });
    fireEvent.change(screen.getByLabelText(/Edge weight/i), { target: { value: '-5' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Edge/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/non-negative/i);
  });
});
