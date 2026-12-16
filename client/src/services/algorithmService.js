import apiClient from './apiClient';

export const algorithmService = {
  async list(params = {}) {
    const { data } = await apiClient.get('/algorithms', { params });
    return { items: data.data, meta: data.meta };
  },

  async getCategories() {
    const { data } = await apiClient.get('/algorithms/categories');
    return data.data;
  },

  async getBySlug(slug) {
    const { data } = await apiClient.get(`/algorithms/${slug}`);
    return data.data;
  },
};
