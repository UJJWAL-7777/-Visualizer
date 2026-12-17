import apiClient from './apiClient';

export const userProgressService = {
  async getDashboard() {
    const { data } = await apiClient.get('/user/dashboard');
    return data.data;
  },

  async recordProgress(payload) {
    const { data } = await apiClient.post('/user/progress', payload);
    return data.data;
  },

  async addBookmark(slug) {
    const { data } = await apiClient.post(`/user/bookmarks/${slug}`);
    return data.data;
  },

  async removeBookmark(slug) {
    const { data } = await apiClient.delete(`/user/bookmarks/${slug}`);
    return data;
  },
};
