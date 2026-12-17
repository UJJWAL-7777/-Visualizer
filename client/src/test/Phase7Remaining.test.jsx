import { describe, expect, it } from 'vitest';
import { ALGORITHM_REGISTRY } from '../algorithms/registry';
import { EVENT_TYPES } from '../engine/events';

const PHASE7_SLUGS = [
  'activity-selection',
  'fractional-knapsack',
  'job-sequencing',
  'huffman-coding',
  'interval-scheduling',
  'kmp-algorithm',
  'rabin-karp',
  'z-algorithm',
  'manacher-algorithm',
  'string-matching',
  'hash-table-chaining',
  'collision-resolution',
  'bitwise-operations',
  'xor-problems',
  'bitmasking',
  'disjoint-set-union',
  'sparse-table',
  'lowest-common-ancestor',
  'heavy-light-decomposition',
];

describe('Phase 7 Greedy, Strings, Hashing/Bits & Advanced Topics', () => {
  it('registers all 19 Phase 7 algorithms (87 total) with valid step generators', () => {
    expect(Object.keys(ALGORITHM_REGISTRY).length).toBe(87);
    for (const slug of PHASE7_SLUGS) {
      const cfg = ALGORITHM_REGISTRY[slug];
      expect(cfg, `Missing registry entry for ${slug}`).toBeDefined();
      const steps = cfg.generateSteps(cfg.defaultInput);
      expect(steps.length).toBeGreaterThan(1);
    }
  });

  it('kmp-algorithm finds pattern match at index 10', () => {
    const steps = ALGORITHM_REGISTRY['kmp-algorithm'].generateSteps();
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.state.foundIndex).toBe(10);
  });

  it('xor-problems isolates unique single number 4 from [4,1,2,1,2]', () => {
    const steps = ALGORITHM_REGISTRY['xor-problems'].generateSteps({ array: [4, 1, 2, 1, 2] });
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toContain('4');
  });

  it('fractional-knapsack achieves optimal value 240', () => {
    const steps = ALGORITHM_REGISTRY['fractional-knapsack'].generateSteps();
    const last = steps[steps.length - 1];
    expect(last.type).toBe(EVENT_TYPES.FOUND);
    expect(last.description).toContain('240');
  });
});
