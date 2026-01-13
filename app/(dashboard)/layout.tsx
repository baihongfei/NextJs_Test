'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Settings,
  LogOut,
  Home,
  UserCircle
} from 'lucide-react';

// 菜单列表
const menuItems = [
  { key: 'dashboard', label: 'dashboard', icon: <Home size={20} />, path: '/dashboard' },
  { key: 'profile', label: 'profile', icon: <User size={20} />, path: '/profile' },
  { key: 'settings', label: 'settings', icon: <Settings size={20} />, path: '/settings' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 切换侧边栏
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  
  // 退出登录
  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="flex items-center justify-between px-4 py-3">
          {/* 移动端菜单按钮 */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-blue-600">Admin</span>
          </div>

          {/* 右侧操作区 */}
          <div className="flex items-center gap-4">
            {/* 语言切换 */}
            <div className="relative">
              <button
                onClick={() => {
                  changeLanguage(language === 'zh' ? 'en' : 'zh');
                }}
                className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100 text-gray-700"
              >
                {language === 'zh' ? t('chinese') : t('english')}
              </button>
            </div>

            {/* 用户信息 */}
            <div className="flex items-center gap-2">
              <UserCircle size={20} className="text-gray-600" />
              <span className="hidden md:inline text-gray-700">{user?.username}</span>
            </div>

            {/* 退出按钮 */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-3 py-1 rounded-md hover:bg-red-50 text-red-600"
            >
              <LogOut size={18} />
              <span className="hidden md:inline">{t('logout')}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* 侧边栏 - 桌面端 */}
        <aside
          className={`hidden lg:block bg-white shadow-md transition-all duration-300 ${
            sidebarOpen ? 'w-64' : 'w-20'
          } flex flex-col h-[calc(100vh-60px)] sticky top-16`}
        >
          {/* 侧边栏头部 */}
          <div className="p-4 border-b flex justify-between items-center">
            <span className={`font-medium text-gray-800 transition-all ${!sidebarOpen && 'opacity-0'}`}>
              {t('menu')}
            </span>
            <button
              onClick={toggleSidebar}
              className="p-1 rounded-full hover:bg-gray-100 text-gray-500"
            >
              {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          </div>

          {/* 菜单列表 */}
          <nav className="flex-1 py-4 overflow-y-auto">
            <ul className="space-y-1 px-2">
              {menuItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.path}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 text-gray-700 group transition-all"
                  >
                    <span className="text-blue-600">{item.icon}</span>
                    <span className={`transition-all ${!sidebarOpen && 'opacity-0 w-0'}`}>
                      {t(item.label)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* 侧边栏 - 移动端 */}
        {mobileMenuOpen && (
          <aside className="lg:hidden fixed inset-0 z-30 bg-black/50">
            <div className="w-64 h-full bg-white shadow-lg p-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg text-gray-800">{t('menu')}</h2>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <nav>
                <ul className="space-y-4">
                  {menuItems.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-50 text-gray-700"
                      >
                        <span className="text-blue-600">{item.icon}</span>
                        <span>{t(item.label)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* 移动端语言切换 */}
              <div className="mt-8 border-t pt-4">
                <div className="px-3 mb-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">{t('language')}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => changeLanguage('zh')}
                      className={`px-3 py-1 rounded-md ${
                        language === 'zh' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {t('chinese')}
                    </button>
                    <button
                      onClick={() => changeLanguage('en')}
                      className={`px-3 py-1 rounded-md ${
                        language === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {t('english')}
                    </button>
                  </div>
                </div>

                {/* 退出按钮 */}
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 w-full rounded-lg hover:bg-red-50 text-red-600"
                >
                  <LogOut size={18} />
                  <span>{t('logout')}</span>
                </button>
              </div>
            </div>
          </aside>
        )}

        {/* 主内容区 */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}