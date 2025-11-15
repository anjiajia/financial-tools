import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { calculateCompound, calculatePublic } from '../services/calculatorService';

const CompoundCalculator = () => {
  const [formData, setFormData] = useState({
    principal: '',
    annualRate: '',
    years: '',
    compoundsPerYear: '1',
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
        result = await calculateCompound(formData);
      } else {
        result = await calculatePublic('compound', {
          principal: parseFloat(formData.principal),
          annualRate: parseFloat(formData.annualRate),
          years: parseFloat(formData.years),
          compoundsPerYear: parseInt(formData.compoundsPerYear),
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
      <h2>复利计算器</h2>
      <p>复利是世界第八大奇迹。了解您的投资如何随时间增长！</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="principal">本金（元）</label>
          <input
            type="number"
            id="principal"
            name="principal"
            value={formData.principal}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="annualRate">年利率（%）</label>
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
          <label htmlFor="years">投资期限（年）</label>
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

        <div className="form-group">
          <label htmlFor="compoundsPerYear">复利频率</label>
          <select
            id="compoundsPerYear"
            name="compoundsPerYear"
            value={formData.compoundsPerYear}
            onChange={handleChange}
            className="form-control"
          >
            <option value="1">每年</option>
            <option value="2">每半年</option>
            <option value="4">每季度</option>
            <option value="12">每月</option>
            <option value="365">每日</option>
          </select>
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
            <span>未来价值：</span>
            <span>¥{results.futureValue.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>本金：</span>
            <span>¥{results.principal.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>总利息：</span>
            <span>¥{results.totalInterest.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>投资期限：</span>
            <span>{results.years} 年</span>
          </div>
          <div className="result-item">
            <span>复利频率：</span>
            <span>每年 {results.compoundsPerYear} 次</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompoundCalculator;
