import apiClient from './apiClient';

export const authService = {
  async register(payload) {
    const { data } = await apiClient.post('/auth/register', payload);
    return data.data;
  },

  async login(payload) {
    const { data } = await apiClient.post('/auth/login', payload);
    return data.data;
  },

  async logout() {
    const { data } = await apiClient.post('/auth/logout');
    return data;
  },

  async getMe() {
    const { data } = await apiClient.get('/auth/me');
    return data.data.user;
  },

  async updateMe(payload) {
    const { data } = await apiClient.patch('/auth/me', payload);
    return data.data.user;
  },
};
