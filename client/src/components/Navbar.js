import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/">
          <h1>金融计算器</h1>
        </Link>
        <ul>
          <li><Link to="/">首页</Link></li>
          <li><Link to="/calculator/mortgage">房贷计算器</Link></li>
          <li><Link to="/calculator/compound">复利计算器</Link></li>
          <li><Link to="/calculator/retirement">退休储蓄</Link></li>
          {isAuthenticated ? (
            <>
              <li><Link to="/history">历史记录</Link></li>
              <li>欢迎, {user?.username}</li>
              <li><button onClick={handleLogout}>退出</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">登录</Link></li>
              <li><Link to="/register">注册</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
