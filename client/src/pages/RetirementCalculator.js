import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { calculateRetirement, calculatePublic } from '../services/calculatorService';

const RetirementCalculator = () => {
  const [formData, setFormData] = useState({
    currentSavings: '',
    monthlyContribution: '',
    annualRate: '',
    years: '',
  });
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let result;
      if (isAuthenticated) {
        result = await calculateRetirement(formData);
      } else {
        result = await calculatePublic('retirement', {
          currentSavings: parseFloat(formData.currentSavings),
          monthlyContribution: parseFloat(formData.monthlyContribution),
          annualRate: parseFloat(formData.annualRate),
          years: parseFloat(formData.years),
        });
      }
      setResults(result.results);
    } catch (err) {
      setError(err.response?.data?.message || '计算失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>退休储蓄计算器</h2>
      <p>开始规划您的退休生活，计算未来的养老金金额</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="currentSavings">当前储蓄（元）</label>
          <input
            type="number"
            id="currentSavings"
            name="currentSavings"
            value={formData.currentSavings}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="monthlyContribution">每月投入（元）</label>
          <input
            type="number"
            id="monthlyContribution"
            name="monthlyContribution"
            value={formData.monthlyContribution}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="annualRate">年投资回报率（%）</label>
          <input
            type="number"
            id="annualRate"
            name="annualRate"
            value={formData.annualRate}
            onChange={handleChange}
            required
            min="0"
            max="100"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="years">距离退休（年）</label>
          <input
            type="number"
            id="years"
            name="years"
            value={formData.years}
            onChange={handleChange}
            required
            min="1"
            max="50"
          />
        </div>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? '计算中...' : '计算'}
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {results && (
        <div className="results-container">
          <h3>计算结果</h3>
          <div className="result-item">
            <span>退休时总额：</span>
            <span>¥{results.totalSavings.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>总投入本金：</span>
            <span>¥{results.totalPrincipal.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>投资收益：</span>
            <span>¥{results.totalEarnings.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>投资期限：</span>
            <span>{results.years} 年</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RetirementCalculator;
