import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getHistory, deleteHistory } from '../services/historyService';

const History = () => {
  const [histories, setHistories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await getHistory();
      setHistories(data.history);
    } catch (err) {
      setError('获取历史记录失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setError('请先登录查看历史记录');
      setLoading(false);
      return;
    }
    loadHistory();
  }, [isAuthenticated]);

  const handleDelete = async (id) => {
    if (!window.confirm('确定要删除这条记录吗？')) return;

    try {
      await deleteHistory(id);
      setHistories(histories.filter((h) => h._id !== id));
    } catch (err) {
      setError('删除失败');
    }
  };

  const getCalculatorTypeText = (type) => {
    const types = {
      mortgage: '房贷计算',
      compound: '复利计算',
      retirement: '退休储蓄',
    };
    return types[type] || type;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('zh-CN');
  };

  const getTypeClass = (type) => {
    return `history-type type-${type}`;
  };

  if (!isAuthenticated) {
    return (
      <div className="form-container">
        <h2>历史记录</h2>
        <div className="error-message">
          请先登录后查看历史记录
        </div>
      </div>
    );
  }

  return (
    <div className="history-container">
      <h2>计算历史记录</h2>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>加载中...</p>
      ) : histories.length === 0 ? (
        <p>暂无计算记录</p>
      ) : (
        <div>
          {histories.map((history) => (
            <div key={history._id} className="history-item">
              <span className={getTypeClass(history.calculatorType)}>
                {getCalculatorTypeText(history.calculatorType)}
              </span>
              <p>计算时间：{formatDate(history.calculatedAt)}</p>

              <div className="history-inputs">
                <small>输入参数：</small>
                <pre>{JSON.stringify(history.inputs, null, 2)}</pre>
              </div>

              <div className="history-results">
                <small>计算结果：</small>
                <pre>{JSON.stringify(history.results, null, 2)}</pre>
              </div>

              <button
                onClick={() => handleDelete(history._id)}
                style={{
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                删除
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
