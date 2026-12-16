import { create } from 'zustand';
import { TOKEN_STORAGE_KEY } from '../config/api';
import { authService } from '../services/authService';
import { extractErrorMessage } from '../services/apiClient';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem(TOKEN_STORAGE_KEY) || null,
  isAuthenticated: false,
  isHydrating: Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)),
  isSubmitting: false,
  error: null,

  clearError: () => set({ error: null }),

  hydrateAuth: async () => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) {
      set({ user: null, token: null, isAuthenticated: false, isHydrating: false });
      return;
    }

    set({ isHydrating: true });
    try {
      const user = await authService.getMe();
      set({ user, token, isAuthenticated: true, isHydrating: false, error: null });
    } catch {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      set({ user: null, token: null, isAuthenticated: false, isHydrating: false });
    }
  },

  register: async ({ name, email, password }) => {
    set({ isSubmitting: true, error: null });
    try {
      const { user, token } = await authService.register({ name, email, password });
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      set({ user, token, isAuthenticated: true, isSubmitting: false, error: null });
      return { ok: true };
    } catch (err) {
      const message = extractErrorMessage(err, 'Registration failed.');
      set({ isSubmitting: false, error: message });
      return { ok: false, message };
    }
  },

  login: async ({ email, password }) => {
    set({ isSubmitting: true, error: null });
    try {
      const { user, token } = await authService.login({ email, password });
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
      set({ user, token, isAuthenticated: true, isSubmitting: false, error: null });
      return { ok: true };
    } catch (err) {
      const message = extractErrorMessage(err, 'Invalid credentials.');
      set({ isSubmitting: false, error: message });
      return { ok: false, message };
    }
  },

  logout: async () => {
    const token = get().token;
    try {
      if (token) {
        await authService.logout();
      }
    } catch {
      // Clear local session regardless of server response
    } finally {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      set({ user: null, token: null, isAuthenticated: false, error: null });
    }
  },
}));
