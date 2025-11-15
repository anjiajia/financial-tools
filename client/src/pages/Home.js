import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      <h1>欢迎使用金融计算器</h1>
      <p className="tagline">
        专业的财经计算工具，帮助您做出明智的理财决策
      </p>

      {/* 广告位 */}
      <div className="ad-container">
        <p>📢 Google AdSense 广告位</p>
        <small>在此处添加您的广告代码</small>
      </div>

      <div className="calculators-grid">
        <div className="calculator-card">
          <h3>🏠 房贷计算器</h3>
          <p>计算您的月供、总利息和总还款金额，帮您了解购房成本</p>
          <Link to="/calculator/mortgage" className="btn">
            开始计算
          </Link>
        </div>

        <div className="calculator-card">
          <h3>💰 复利计算器</h3>
          <p>了解复利效应，计算您的投资在未来的价值</p>
          <Link to="/calculator/compound" className="btn">
            开始计算
          </Link>
        </div>

        <div className="calculator-card">
          <h3>🌅 退休储蓄计算器</h3>
          <p>规划您的退休生活，计算需要储蓄的金额</p>
          <Link to="/calculator/retirement" className="btn">
            开始计算
          </Link>
        </div>
      </div>

      {/* 广告位 */}
      <div className="ad-container">
        <p>📢 Google AdSense 广告位</p>
        <small>在此处添加您的广告代码</small>
      </div>

      <div className="features">
        <h2>主要功能</h2>
        <ul>
          <li>✅ 精确的金融计算</li>
          <li>✅ 保存计算历史</li>
          <li>✅ 响应式设计，支持移动端</li>
          <li>✅ 用户账户管理</li>
          <li>✅ 专业的可视化结果</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
