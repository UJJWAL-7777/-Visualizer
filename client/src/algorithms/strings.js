import { createStepSnapshot, EVENT_TYPES } from '../engine/events';

export function kmpAlgorithmSteps() {
  const text = 'ABABDABACDABABCABAB'.split('');
  const pattern = 'ABABCABAB';
  const lps = [0, 0, 1, 2, 0, 1, 2, 3, 4];

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `KMP Search for "${pattern}" with precomputed LPS = [${lps.join(', ')}].`,
      state: { array: text, eliminated: [] },
    }),
  ];

  let i = 0;
  let j = 0;
  let comps = 0;
  while (i < text.length) {
    comps += 1;
    if (pattern[j] === text[i]) {
      i += 1;
      j += 1;
    }
    if (j === pattern.length) {
      const start = i - j;
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.FOUND,
          codeLine: 6,
          description: `Pattern "${pattern}" matched at index ${start}!`,
          activeIds: Array.from({ length: pattern.length }, (_, k) => start + k),
          pointers: { start, i: i - 1 },
          state: { array: text, eliminated: [], foundIndex: start },
          metrics: { comparisons: comps, swaps: 0, operations: comps },
        })
      );
      return steps;
    }
    if (i < text.length && pattern[j] !== text[i]) {
      steps.push(
        createStepSnapshot({
          stepIndex: steps.length,
          type: EVENT_TYPES.COMPARE,
          codeLine: 8,
          description: `Mismatch at text[${i}] ('${text[i]}') vs pattern[${j}] ('${pattern[j]}'); jump j = ${j > 0 ? lps[j - 1] : 0}.`,
          activeIds: [i],
          pointers: { i },
          state: { array: text, eliminated: [] },
          metrics: { comparisons: comps, swaps: 0, operations: comps },
        })
      );
      if (j !== 0) j = lps[j - 1];
      else i += 1;
    }
  }
  return steps;
}

export function rabinKarpSteps() {
  const text = 'GEEKSFORGEEKS'.split('');
  const pattern = 'FOR';
  const m = pattern.length;
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Rabin-Karp rolling hash search for "${pattern}" in "${text.join('')}".`,
      state: { array: text, eliminated: [] },
    }),
  ];

  const hash = (s) => s.reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const pHash = hash(pattern.split(''));

  for (let i = 0; i <= text.length - m; i++) {
    const win = text.slice(i, i + m);
    const wHash = hash(win);
    const match = wHash === pHash && win.join('') === pattern;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: match ? EVENT_TYPES.FOUND : EVENT_TYPES.COMPARE,
        codeLine: match ? 5 : 3,
        description: match
          ? `Hash ${wHash} == ${pHash} & characters match at index ${i}!`
          : `Window [${i}..${i + m - 1}] "${win.join('')}" hash=${wHash} vs target=${pHash}.`,
        activeIds: Array.from({ length: m }, (_, k) => i + k),
        pointers: { i },
        state: { array: text, eliminated: [], ...(match ? { foundIndex: i } : {}) },
        metrics: { comparisons: i + 1, swaps: 0, operations: i + 1 },
      })
    );
    if (match) break;
  }
  return steps;
}

export function zAlgorithmSteps() {
  const str = 'aab$baabaa'.split('');
  const n = str.length;
  const Z = new Array(n).fill(0);
  let L = 0;
  let R = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Z-Algorithm on "${str.join('')}" (pattern$text).`,
      state: { array: [...Z], eliminated: [] },
    }),
  ];

  for (let i = 1; i < n; i++) {
    if (i <= R) Z[i] = Math.min(R - i + 1, Z[i - L]);
    while (i + Z[i] < n && str[Z[i]] === str[i + Z[i]]) Z[i] += 1;
    if (i + Z[i] - 1 > R) {
      L = i;
      R = i + Z[i] - 1;
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: Z[i] === 3 ? EVENT_TYPES.FOUND : EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `Z[${i}] = ${Z[i]} (Z-box [${L}..${R}]).`,
        activeIds: [i],
        pointers: { i, L, R },
        state: { array: [...Z], eliminated: [] },
        metrics: { comparisons: i, swaps: 0, operations: i },
      })
    );
  }
  return steps;
}

export function manacherSteps() {
  const s = '#a#b#a#b#a#'.split('');
  const n = s.length;
  const P = new Array(n).fill(0);
  let C = 0;
  let R = 0;

  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: "Manacher's Algorithm on transformed string '#a#b#a#b#a#' for O(n) longest palindrome.",
      state: { array: [...P], eliminated: [] },
    }),
  ];

  for (let i = 1; i < n - 1; i++) {
    const mirror = 2 * C - i;
    if (i < R) P[i] = Math.min(R - i, P[mirror]);
    while (i + 1 + P[i] < n && i - 1 - P[i] >= 0 && s[i + 1 + P[i]] === s[i - 1 - P[i]]) {
      P[i] += 1;
    }
    if (i + P[i] > R) {
      C = i;
      R = i + P[i];
    }
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: EVENT_TYPES.INSERT,
        codeLine: 5,
        description: `Center ${i} ('${s[i]}'): palindrome radius P[${i}] = ${P[i]}.`,
        activeIds: [i],
        pointers: { C, i },
        state: { array: [...P], eliminated: [] },
        metrics: { comparisons: i, swaps: 0, operations: i },
      })
    );
  }
  return steps;
}

export function stringMatchingSteps() {
  const text = 'ABAAABCD'.split('');
  const pat = 'ABC';
  const steps = [
    createStepSnapshot({
      stepIndex: 0,
      type: EVENT_TYPES.INIT,
      codeLine: 1,
      description: `Naive String Matching for "${pat}" in "${text.join('')}".`,
      state: { array: text, eliminated: [] },
    }),
  ];

  for (let i = 0; i <= text.length - pat.length; i++) {
    const sub = text.slice(i, i + pat.length).join('');
    const ok = sub === pat;
    steps.push(
      createStepSnapshot({
        stepIndex: steps.length,
        type: ok ? EVENT_TYPES.FOUND : EVENT_TYPES.COMPARE,
        codeLine: ok ? 4 : 3,
        description: ok ? `Matched "${pat}" at index ${i}!` : `Compare "${sub}" with "${pat}" at index ${i}.`,
        activeIds: Array.from({ length: pat.length }, (_, k) => i + k),
        pointers: { i },
        state: { array: text, eliminated: [], ...(ok ? { foundIndex: i } : {}) },
        metrics: { comparisons: i + 1, swaps: 0, operations: i + 1 },
      })
    );
    if (ok) break;
  }
  return steps;
}
