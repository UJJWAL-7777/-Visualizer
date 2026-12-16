export const EVENT_TYPES = Object.freeze({
  INIT: 'init',
  COMPARE: 'compare',
  SWAP: 'swap',
  INSERT: 'insert',
  DELETE: 'delete',
  VISIT: 'visit',
  HIGHLIGHT: 'highlight',
  ELIMINATE: 'eliminate',
  TRAVERSE: 'traverse',
  PUSH: 'push',
  POP: 'pop',
  RELAX: 'relax',
  BACKTRACK: 'backtrack',
  FOUND: 'found',
  COMPLETE: 'complete',
});

export const EVENT_COLORS = Object.freeze({
  default: '#3b82f6',
  compare: '#38bdf8',
  highlight: '#38bdf8',
  swap: '#a855f7',
  relax: '#a855f7',
  insert: '#10b981',
  push: '#10b981',
  found: '#10b981',
  complete: '#10b981',
  sorted: '#10b981',
  delete: '#f43f5e',
  pop: '#f43f5e',
  eliminate: '#475569',
  backtrack: '#f43f5e',
  visit: '#f59e0b',
  traverse: '#f59e0b',
});

export function getEventColor(type) {
  return EVENT_COLORS[type] || EVENT_COLORS.default;
}

export function createStepSnapshot({
  stepIndex = 0,
  type = EVENT_TYPES.INIT,
  description = '',
  codeLine = null,
  activeIds = [],
  secondaryIds = [],
  pointers = {},
  state = {},
  metrics = { comparisons: 0, swaps: 0, operations: 0 },
}) {
  return {
    stepIndex,
    type,
    description,
    codeLine,
    activeIds: [...activeIds],
    secondaryIds: [...secondaryIds],
    pointers: { ...pointers },
    state: structuredClone(state),
    metrics: { ...metrics },
  };
}
