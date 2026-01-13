'use client';

import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../context/AuthContext';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('dashboard')}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* 卡片1 */}
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
          <h3 className="text-lg font-medium text-blue-800 mb-2">用户信息</h3>
          <p className="text-gray-700">用户名: {user?.username}</p>
          <p className="text-gray-600 text-sm mt-1">角色: 管理员</p>
        </div>
        
        {/* 卡片2 */}
        <div className="bg-green-50 rounded-lg p-6 border border-green-100">
          <h3 className="text-lg font-medium text-green-800 mb-2">系统状态</h3>
          <p className="text-gray-700">运行时间: 100 天</p>
          <p className="text-gray-600 text-sm mt-1">版本: v1.0.0</p>
        </div>
        
        {/* 卡片3 */}
        <div className="bg-purple-50 rounded-lg p-6 border border-purple-100">
          <h3 className="text-lg font-medium text-purple-800 mb-2">数据统计</h3>
          <p className="text-gray-700">总用户数: 1,250</p>
          <p className="text-gray-600 text-sm mt-1">今日新增: 25</p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 border">
        <h3 className="text-lg font-medium text-gray-800 mb-4">欢迎使用后台管理系统</h3>
        <p className="text-gray-600">
          这是基于 Next.js 14 + Tailwind CSS 开发的后台管理系统模板，包含登录/注册、
          可折叠菜单、中英文切换、个人中心等核心功能。
        </p>
      </div>
    </div>
  );
}