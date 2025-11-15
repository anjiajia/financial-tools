import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCurrentUser, logout } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 加载用户信息
  const loadUser = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userData = await getCurrentUser();
        setUser(userData);
      }
    } catch (error) {
      console.error('加载用户信息失败:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  // 注销
  const handleLogout = () => {
    logout();
    setUser(null);
  };

  useEffect(() => {
    loadUser();
  }, []);

  const value = {
    user,
    setUser,
    logout: handleLogout,
    isAuthenticated: !!user,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
