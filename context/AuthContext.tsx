'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // 确保导入了useRouter
import { getToken, getUserInfo, removeToken, removeUserInfo, setToken, setUserInfo } from '../lib/auth';

interface User {
  id: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string, remember: boolean) => Promise<{ success: boolean; message: string }>;
  register: (username: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); // 初始化router

  // 初始化：检查登录态
  useEffect(() => {
    const initAuth = () => {
      const token = getToken();
      const userInfo = getUserInfo();
      if (token && userInfo) {
        setUser(userInfo);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // 登录（重点修改：添加跳转逻辑）
  const login = async (username: string, password: string, remember: boolean) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (data.success) {
        setToken(data.token, remember);
        setUserInfo(data.user, remember);
        setUser(data.user);
        // 🌟 新增：登录成功后跳转到仪表盘
        router.push('/dashboard');
        return { success: true, message: data.message };
      } else {
        return { success: false, message: data.message };
      }
    } catch (error) {
      return { success: false, message: 'Network error' };
    }
  };

  // 注册
  const register = async (username: string, password: string) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Network error' };
    }
  };

  // 退出
  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      removeToken();
      removeUserInfo();
      setUser(null);
      router.push('/login');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};