import { describe, expect, it } from 'vitest';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';
import { EVENT_TYPES } from '../engine/events';

const PHASE6_SLUGS = [
  'factorial',
  'fibonacci-recursion',
  'subsets',
  'permutations',
  'n-queens',
  'sudoku-solver',
  'rat-in-a-maze',
  'word-search',
  'fibonacci-dp',
  'climbing-stairs',
  'zero-one-knapsack',
  'unbounded-knapsack',
  'coin-change',
  'lcs',
  'lis',
  'matrix-chain-multiplication',
  'grid-dp',
  'dp-on-trees',
];

describe('Phase 6 Recursion, Backtracking & Dynamic Programming', () => {
  it('registers all 18 Phase 6 algorithms with valid step generators', () => {
    for (const slug of PHASE6_SLUGS) {
      const cfg = ALGORITHM_REGISTRY[slug];
      expect(cfg, `Missing registry entry for ${slug}`).toBeDefined();
      const steps = cfg.generateSteps(cfg.defaultInput);
      expect(steps.length).toBeGreaterThan(1);
    }
  });

  it('0/1 Knapsack computes optimal value 22 for w=[1,2,3], v=[6,10,12], W=5', () => {
    const steps = ALGORITHM_REGISTRY['zero-one-knapsack'].generateSteps();
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toContain('22');
  });

  it('Coin Change computes minimum 2 coins for [1,3,4] and amount 6', () => {
    const steps = ALGORITHM_REGISTRY['coin-change'].generateSteps({ array: [1, 3, 4], k: 6 });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toContain('2');
  });

  it('N-Queens places 4 non-attacking queens on 4x4 board', () => {
    const steps = ALGORITHM_REGISTRY['n-queens'].generateSteps({ n: 4 });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    const queensCount = last.state.grid.flat().filter((c) => c === 'Q').length;
    expect(queensCount).toBe(4);
  });
});
