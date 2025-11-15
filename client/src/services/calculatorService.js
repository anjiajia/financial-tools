import api from './api';

// 房贷计算器
export const calculateMortgage = async (data) => {
  const response = await api.post('/calculator/mortgage', data);
  return response.data;
};

// 复利计算器
export const calculateCompound = async (data) => {
  const response = await api.post('/calculator/compound', data);
  return response.data;
};

// 退休储蓄计算器
export const calculateRetirement = async (data) => {
  const response = await api.post('/calculator/retirement', data);
  return response.data;
};

// 公开计算器（无需登录）
export const calculatePublic = async (type, data) => {
  const response = await api.post('/calculator/all-public', { type, data });
  return response.data;
};

// 计算所有计算器类型（用于演示页面）
export const calculateAllTypes = async () => {
  return {
    mortgage: calculatePublic('mortgage', {
      principal: 500000,
      annualRate: 4.5,
      years: 30
    }),
    compound: calculatePublic('compound', {
      principal: 10000,
      annualRate: 7,
      years: 10,
      compoundsPerYear: 4
    }),
    retirement: calculatePublic('retirement', {
      currentSavings: 50000,
      monthlyContribution: 1000,
      annualRate: 8,
      years: 25
    })
  };
};
