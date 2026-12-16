import { create } from 'zustand';

export const useExecutionStore = create((set, get) => ({
  steps: [],
  currentStepIndex: 0,
  isPlaying: false,
  speed: 1,
  renderMode: '3d', // '3d' | '2d'
  quality: 'high', // 'high' | 'medium' | 'low'
  rendererType: 'sorting',
  title: '',

  loadTimeline: (steps, { rendererType = 'sorting', title = '' } = {}) => {
    set({
      steps: Array.isArray(steps) ? steps : [],
      currentStepIndex: 0,
      isPlaying: false,
      rendererType,
      title,
    });
  },

  play: () => {
    const { steps, currentStepIndex } = get();
    if (steps.length === 0) return;
    if (currentStepIndex >= steps.length - 1) {
      set({ currentStepIndex: 0, isPlaying: true });
    } else {
      set({ isPlaying: true });
    }
  },

  pause: () => set({ isPlaying: false }),

  togglePlay: () => {
    const { isPlaying, play, pause } = get();
    if (isPlaying) pause();
    else play();
  },

  nextStep: () => {
    const { currentStepIndex, steps } = get();
    if (currentStepIndex < steps.length - 1) {
      set({ currentStepIndex: currentStepIndex + 1 });
      return true;
    }
    set({ isPlaying: false });
    return false;
  },

  prevStep: () => {
    const { currentStepIndex } = get();
    if (currentStepIndex > 0) {
      set({ currentStepIndex: currentStepIndex - 1, isPlaying: false });
      return true;
    }
    return false;
  },

  goToStep: (index) => {
    const { steps } = get();
    if (steps.length === 0) return;
    const clamped = Math.max(0, Math.min(steps.length - 1, Number(index) || 0));
    set({ currentStepIndex: clamped, isPlaying: false });
  },

  restart: () => set({ currentStepIndex: 0, isPlaying: false }),

  setSpeed: (speed) => {
    const clamped = Math.max(0.25, Math.min(4, Number(speed) || 1));
    set({ speed: clamped });
  },

  setRenderMode: (renderMode) => set({ renderMode: renderMode === '2d' ? '2d' : '3d' }),

  setQuality: (quality) => {
    if (['high', 'medium', 'low'].includes(quality)) {
      set({ quality });
    }
  },
}));
