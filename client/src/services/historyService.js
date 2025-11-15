import api from './api';

// 获取计算历史
export const getHistory = async (params = {}) => {
  const queryParams = new URLSearchParams();
  if (params.page) queryParams.append('page', params.page);
  if (params.limit) queryParams.append('limit', params.limit);
  if (params.type) queryParams.append('type', params.type);

  const response = await api.get(`/history?${queryParams}`);
  return response.data;
};

// 获取单个历史记录
export const getHistoryById = async (id) => {
  const response = await api.get(`/history/${id}`);
  return response.data;
};

// 删除历史记录
export const deleteHistory = async (id) => {
  const response = await api.delete(`/history/${id}`);
  return response.data;
};
