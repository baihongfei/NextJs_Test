'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSettings } from '../../context/SettingsContext';
import { useDynamicMenu } from '../../components/DynamicMenu';
import SettingsDrawer from '../../components/SettingsDrawer';
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Settings,
  LogOut,
  Home,
  UserCircle,
  Users,
  Shield,
  Key,
  User,
  ChevronDown,
  Globe,
  Check
} from 'lucide-react';

const LANGUAGES = [
  { code: 'zh', label: '简体中文', flag: '🇨🇳' },
  { code: 'en', label: 'English', flag: '🇺🇸' }
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useTranslation();
  const { user, logout, permissions } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const { settings } = useSettings();
  const dynamicMenus = useDynamicMenu(permissions);
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsDrawerOpen, setSettingsDrawerOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const languageDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSidebarOpen(!settings.sidebarCollapsed);
  }, [settings.sidebarCollapsed]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target as Node)) {
        setLanguageDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  
  const handleLogout = async () => {
    setUserDropdownOpen(false);
    await logout();
  };

  const handleLanguageChange = (code: string) => {
    changeLanguage(code as 'zh' | 'en');
    setLanguageDropdownOpen(false);
  };

  const currentLanguage = LANGUAGES.find(lang => lang.code === language) || LANGUAGES[0];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      {/* Header - 固定在顶部 */}
      <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-sm z-30 transition-colors duration-300 h-16">
        <div className="flex items-center justify-between h-full px-4 lg:px-6">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">Admin</span>
            <span className="hidden md:inline text-sm text-gray-500 dark:text-gray-400">({user?.role})</span>
          </div>

          <div className="flex items-center gap-2">
            {/* 设置按钮 */}
            <button
              onClick={() => setSettingsDrawerOpen(true)}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              title="系统设置"
            >
              <Settings size={20} />
            </button>

            {/* 语言选择下拉菜单 */}
            <div className="relative" ref={languageDropdownRef}>
              <button
                onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              >
                <Globe size={20} />
                <span className="hidden md:inline text-sm font-medium">{currentLanguage.label}</span>
                <ChevronDown size={16} className={`transition-transform ${languageDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {languageDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                  <div className="py-2">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{lang.flag}</span>
                          <span className="font-medium">{lang.label}</span>
                        </div>
                        {language === lang.code && (
                          <Check size={18} className="text-blue-600 dark:text-blue-400" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 用户下拉菜单 */}
            <div className="relative" ref={userDropdownRef}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
              >
                <UserCircle size={20} className="text-gray-600 dark:text-gray-400" />
                <span className="hidden md:inline font-medium">{user?.username}</span>
                <ChevronDown size={16} className={`transition-transform ${userDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                  {/* 用户信息 */}
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                        {user?.username?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-white">{user?.username}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{user?.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* 菜单项 */}
                  <div className="py-2">
                    <Link
                      href="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      <User size={18} />
                      <span>{t('personalInfo')}</span>
                    </Link>
                    
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        setSettingsDrawerOpen(true);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                    >
                      <Settings size={18} />
                      <span>{t('settings')}</span>
                    </button>

                    <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 transition-colors"
                    >
                      <LogOut size={18} />
                      <span>{t('logout')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 主体内容区域 */}
      <div className="flex pt-16 min-h-screen">
        {/* 左侧菜单栏 - 固定定位 */}
        <aside
          className={`hidden lg:block fixed left-0 top-16 bottom-0 bg-white dark:bg-gray-800 shadow-lg transition-all duration-300 flex-col ${
            sidebarOpen ? 'w-64' : 'w-20'
          } z-20 overflow-hidden`}
        >
          <div className={`h-14 border-b border-gray-200 dark:border-gray-700 flex items-center px-3 ${
            sidebarOpen ? 'justify-between' : 'justify-center'
          }`}>
            <span className={`font-medium text-gray-800 dark:text-gray-200 transition-all overflow-hidden whitespace-nowrap ${
              !sidebarOpen ? 'w-0 opacity-0' : 'w-auto opacity-100'
            }`}>
              {t('menu')}
            </span>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors flex-shrink-0"
            >
              {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          </div>

          <nav className="flex-1 py-2 overflow-y-auto overflow-x-hidden">
            <ul className="space-y-1">
              {dynamicMenus.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300 group transition-all mx-2 ${
                      sidebarOpen ? 'px-3 py-3' : 'px-0 py-3 justify-center'
                    }`}
                    title={!sidebarOpen ? t(item.label) : undefined}
                  >
                    <span className="text-blue-600 dark:text-blue-400 flex-shrink-0 flex items-center justify-center">
                      {item.icon}
                    </span>
                    <span className={`transition-all overflow-hidden whitespace-nowrap ${
                      !sidebarOpen ? 'w-0 opacity-0' : 'w-auto opacity-100'
                    }`}>
                      {t(item.label)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* 移动端菜单 */}
        {mobileMenuOpen && (
          <aside className="lg:hidden fixed inset-0 z-40 bg-black/50">
            <div 
              className="w-72 h-full bg-white dark:bg-gray-800 shadow-xl p-0 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="font-bold text-lg text-gray-800 dark:text-gray-200">{t('menu')}</h2>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-2">
                  {dynamicMenus.map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-blue-600 dark:text-blue-400">{item.icon}</span>
                        <span>{t(item.label)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">{t('language')}</h3>
                  <div className="flex flex-col gap-2">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          handleLanguageChange(lang.code);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md ${
                          language === lang.code 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 px-3 py-3 w-full rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                >
                  <LogOut size={18} />
                  <span>{t('logout')}</span>
                </button>
              </div>
            </div>
          </aside>
        )}

        {/* 主内容区域 - 独立滚动 */}
        <main className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
        }`}>
          <div className="p-6 min-h-[calc(100vh-4rem)]">
            {children}
          </div>
        </main>
      </div>

      {/* 设置抽屉 */}
      <SettingsDrawer 
        isOpen={settingsDrawerOpen} 
        onClose={() => setSettingsDrawerOpen(false)} 
      />
    </div>
  );
}
