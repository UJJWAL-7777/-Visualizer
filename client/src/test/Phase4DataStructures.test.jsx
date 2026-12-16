import { describe, expect, it } from 'vitest';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';
import { EVENT_TYPES } from '../engine/events';

const PHASE4_SLUGS = [
  'singly-linked-list',
  'doubly-linked-list',
  'circular-linked-list',
  'linked-list-reversal',
  'cycle-detection',
  'middle-node',
  'merge-two-sorted-lists',
  'stack',
  'queue',
  'circular-queue',
  'deque',
  'monotonic-stack',
  'monotonic-queue',
  'priority-queue',
  'binary-tree',
  'binary-search-tree',
  'avl-tree',
  'red-black-tree',
  'heap',
  'trie',
  'segment-tree',
  'fenwick-tree',
];

describe('Phase 4 Linked Lists, Stacks, Queues & Trees', () => {
  it('registers all 22 Phase 4 algorithms with valid step generators and multi-language code', () => {
    for (const slug of PHASE4_SLUGS) {
      const cfg = ALGORITHM_REGISTRY[slug];
      expect(cfg, `Missing registry entry for ${slug}`).toBeDefined();
      expect(cfg.code?.cpp).toBeTruthy();
      expect(cfg.code?.java).toBeTruthy();
      expect(cfg.code?.python).toBeTruthy();
      expect(cfg.code?.javascript).toBeTruthy();
      const steps = cfg.generateSteps(cfg.defaultInput);
      expect(steps.length).toBeGreaterThan(1);
    }
  });

  it('linked-list-reversal reverses node order deterministically', () => {
    const steps = ALGORITHM_REGISTRY['linked-list-reversal'].generateSteps({
      array: [1, 2, 3, 4],
    });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.COMPLETE);
    expect(last.state.nodes.map((n) => n.value)).toEqual([4, 3, 2, 1]);
  });

  it('cycle-detection detects a cycle with Floyd slow/fast pointers', () => {
    const steps = ALGORITHM_REGISTRY['cycle-detection'].generateSteps({
      array: [3, 2, 0, -4],
    });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toMatch(/Cycle detected/i);
  });

  it('binary-search-tree finds an existing target', () => {
    const steps = ALGORITHM_REGISTRY['binary-search-tree'].generateSteps({
      array: [50, 30, 70, 20, 40],
      target: 40,
    });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toContain('40');
  });
});
