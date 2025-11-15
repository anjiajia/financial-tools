import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { calculateMortgage, calculatePublic } from '../services/calculatorService';

const MortgageCalculator = () => {
  const [formData, setFormData] = useState({
    principal: '',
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
        result = await calculateMortgage({
          principal: parseFloat(formData.principal),
          annualRate: parseFloat(formData.annualRate),
          years: parseFloat(formData.years),
        });
      } else {
        result = await calculatePublic('mortgage', {
          principal: parseFloat(formData.principal),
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
      <h2>房贷计算器</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="principal">贷款金额（元）</label>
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
          <label htmlFor="years">贷款期限（年）</label>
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
            <span>月供金额：</span>
            <span>¥{results.monthlyPayment.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>总还款金额：</span>
            <span>¥{results.totalPayment.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>总利息：</span>
            <span>¥{results.totalInterest.toLocaleString()}</span>
          </div>
          <div className="result-item">
            <span>还款期数：</span>
            <span>{results.years * 12} 期</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MortgageCalculator;
