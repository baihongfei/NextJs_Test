'use client';

import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../context/AuthContext';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('dashboard')}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-6 border border-blue-100 dark:border-blue-900/50 transition-colors">
          <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-2">{t('userInfo') || '用户信息'}</h3>
          <p className="text-gray-700 dark:text-gray-300">{t('username')}: {user?.username}</p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{t('role')}: {user?.role}</p>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-6 border border-green-100 dark:border-green-900/50 transition-colors">
          <h3 className="text-lg font-medium text-green-800 dark:text-green-300 mb-2">{t('systemStatus') || '系统状态'}</h3>
          <p className="text-gray-700 dark:text-gray-300">{t('uptime') || '运行时间'}: 100 {t('days') || '天'}</p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{t('version') || '版本'}: v1.0.0</p>
        </div>
        
        <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-6 border border-purple-100 dark:border-purple-900/50 transition-colors">
          <h3 className="text-lg font-medium text-purple-800 dark:text-purple-300 mb-2">{t('statistics') || '数据统计'}</h3>
          <p className="text-gray-700 dark:text-gray-300">{t('totalUsers') || '总用户数'}: 1,250</p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{t('todayNew') || '今日新增'}: 25</p>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 border border-gray-200 dark:border-gray-600 transition-colors">
        <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">{t('welcome')}</h3>
        <p className="text-gray-600 dark:text-gray-300">
          {t('systemDescription') || '这是基于 Next.js 14 + Tailwind CSS 开发的后台管理系统模板，包含登录/注册、可折叠菜单、中英文切换、个人中心、权限管理、暗色模式等核心功能。'}
        </p>
      </div>
    </div>
  );
}
