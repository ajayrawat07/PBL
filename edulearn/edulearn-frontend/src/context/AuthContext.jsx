import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('edulearn_token') || null);
  const [isLoading, setIsLoading] = useState(true);

  // Load initial user session
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('edulearn_token');
      const storedUser = localStorage.getItem('edulearn_user');

      if (storedToken) {
        if (storedUser) {
          try {
            setUser(JSON.parse(storedUser));
          } catch (e) {
            console.error('Failed to parse cached user:', e);
          }
        }
        try {
          const res = await authService.getCurrentUser();
          if (res?.data) {
            setUser(res.data);
            localStorage.setItem('edulearn_user', JSON.stringify(res.data));
          }
        } catch (err) {
          console.error('Session expired or invalid:', err);
          logout();
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await authService.login(email, password);
      if (res?.data?.token) {
        const { token, ...userData } = res.data;
        setToken(token);
        setUser(userData);
        localStorage.setItem('edulearn_token', token);
        localStorage.setItem('edulearn_user', JSON.stringify(userData));
        return { success: true, user: userData };
      }
      return { success: false, message: 'Invalid response from server' };
    } catch (err) {
      return {
        success: false,
        message: err.message || 'Login failed. Please verify your credentials.',
      };
    }
  };

  const register = async (name, email, password, role) => {
    try {
      const res = await authService.register(name, email, password, role);
      if (res?.data?.token) {
        const { token, ...userData } = res.data;
        setToken(token);
        setUser(userData);
        localStorage.setItem('edulearn_token', token);
        localStorage.setItem('edulearn_user', JSON.stringify(userData));
        return { success: true, user: userData };
      }
      return { success: false, message: 'Invalid response from server' };
    } catch (err) {
      return {
        success: false,
        message: err.message || 'Registration failed.',
      };
    }
  };

  const logout = () => {
    try {
      authService.logout();
    } catch (e) {
      // ignore
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem('edulearn_token');
    localStorage.removeItem('edulearn_user');
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    role: user?.role,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
