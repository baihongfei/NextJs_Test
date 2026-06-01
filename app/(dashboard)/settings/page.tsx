'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../context/LanguageContext';
import { useSettings } from '../../../context/SettingsContext';
import { Moon, Sun, Monitor, Shield, Lock, AlertCircle, Type } from 'lucide-react';

export default function SettingsPage() {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();
  const { settings, updateSettings } = useSettings();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    updateSettings({ theme });
    showSuccessMessage('主题设置已更新');
  };

  const handleFontSizeChange = (fontSize: 'small' | 'medium' | 'large') => {
    updateSettings({ fontSize });
    showSuccessMessage('字体大小已更新');
  };

  const handleSidebarChange = (checked: boolean) => {
    updateSettings({ sidebarCollapsed: checked });
    showSuccessMessage('侧边栏设置已更新');
  };

  const handleTwoFactorChange = (checked: boolean) => {
    updateSettings({ twoFactorEnabled: checked });
    showSuccessMessage(checked ? '两步验证已开启' : '两步验证已关闭');
  };

  const showSuccessMessage = (message: string) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('settings')}</h1>
      
      {showSuccess && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg flex items-center gap-2">
          <AlertCircle size={18} />
          <span>{successMessage}</span>
        </div>
      )}
      
      <div className="max-w-2xl">
        {/* 语言设置 */}
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{t('language')}</h2>
          
          <div className="flex gap-4">
            <button
              onClick={() => {
                changeLanguage('zh');
                updateSettings({ language: 'zh' });
              }}
              className={`px-6 py-3 rounded-lg border transition-colors ${
                language === 'zh' 
                  ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                  : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
              }`}
            >
              {t('chinese')}
            </button>
            
            <button
              onClick={() => {
                changeLanguage('en');
                updateSettings({ language: 'en' });
              }}
              className={`px-6 py-3 rounded-lg border transition-colors ${
                language === 'en' 
                  ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                  : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
              }`}
            >
              {t('english')}
            </button>
          </div>
        </div>

        {/* 界面设置 */}
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Type size={20} className="text-blue-600 dark:text-blue-400" />
            界面设置
          </h2>
          
          {/* 字体大小设置 */}
          <div className="mb-6">
            <label className="text-gray-700 dark:text-gray-300 mb-3 block font-medium">字体大小</label>
            <div className="flex gap-3">
              <button
                onClick={() => handleFontSizeChange('small')}
                className={`flex-1 px-4 py-3 rounded-lg border transition-colors ${
                  settings.fontSize === 'small'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-xs mb-1">小</div>
                  <div className="text-sm font-medium">A</div>
                </div>
              </button>
              
              <button
                onClick={() => handleFontSizeChange('medium')}
                className={`flex-1 px-4 py-3 rounded-lg border transition-colors ${
                  settings.fontSize === 'medium'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-sm mb-1">中</div>
                  <div className="text-base font-medium">A</div>
                </div>
              </button>
              
              <button
                onClick={() => handleFontSizeChange('large')}
                className={`flex-1 px-4 py-3 rounded-lg border transition-colors ${
                  settings.fontSize === 'large'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-base mb-1">大</div>
                  <div className="text-lg font-medium">A</div>
                </div>
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              当前: {settings.fontSize === 'small' ? '小字体 (14px)' : settings.fontSize === 'medium' ? '中字体 (16px)' : '大字体 (18px)'}
            </p>
          </div>
          
          {/* 主题设置 */}
          <div className="mb-6">
            <label className="text-gray-700 dark:text-gray-300 mb-3 block font-medium">主题模式</label>
            <div className="flex gap-3">
              <button
                onClick={() => handleThemeChange('light')}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-colors ${
                  settings.theme === 'light'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                }`}
              >
                <Sun size={18} />
                <span>浅色</span>
              </button>
              
              <button
                onClick={() => handleThemeChange('dark')}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-colors ${
                  settings.theme === 'dark'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                }`}
              >
                <Moon size={18} />
                <span>深色</span>
              </button>
              
              <button
                onClick={() => handleThemeChange('system')}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-colors ${
                  settings.theme === 'system'
                    ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                }`}
              >
                <Monitor size={18} />
                <span>跟随系统</span>
              </button>
            </div>
          </div>
          
          {/* 侧边栏设置 */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div>
                <label className="text-gray-700 dark:text-gray-200 font-medium block">侧边栏默认折叠</label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">启动时侧边栏将保持折叠状态</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={settings.sidebarCollapsed}
                  onChange={(e) => handleSidebarChange(e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:after:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* 安全设置 */}
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Shield size={20} className="text-blue-600 dark:text-blue-400" />
            安全设置
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div>
                <label className="text-gray-700 dark:text-gray-200 font-medium block">开启两步验证</label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">启用后登录时需要输入手机验证码</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={settings.twoFactorEnabled}
                  onChange={(e) => handleTwoFactorChange(e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:after:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-gray-700 dark:text-gray-200 font-medium block flex items-center gap-2">
                    <Lock size={18} />
                    修改密码
                  </label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">定期更换密码可以提高账户安全性</p>
                </div>
                <button 
                  onClick={() => setShowPasswordModal(true)}
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
                >
                  修改
                </button>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-gray-700 dark:text-gray-200 font-medium block">活跃设备</label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">查看并管理登录的设备</p>
                </div>
                <button className="px-4 py-2 border border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                  查看
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 通知设置 */}
        <div className="mb-8 border-b border-gray-200 dark:border-gray-700 pb-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">通知设置</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div>
                <label className="text-gray-700 dark:text-gray-200 font-medium block">邮件通知</label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">接收系统重要通知邮件</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:after:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors">
              <div>
                <label className="text-gray-700 dark:text-gray-200 font-medium block">安全警报</label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">异常登录和密码变更通知</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:after:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 修改密码弹窗 */}
      {showPasswordModal && (
        <PasswordModal onClose={() => setShowPasswordModal(false)} />
      )}
    </div>
  );
}

function PasswordModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.currentPassword) {
      setError('请输入当前密码');
      return;
    }

    if (!form.newPassword) {
      setError('请输入新密码');
      return;
    }

    if (form.newPassword.length < 6) {
      setError('新密码长度至少6位');
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      alert('密码修改成功！');
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md shadow-xl transition-colors">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-800 dark:text-white">
          <Lock size={24} />
          修改密码
        </h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg flex items-center gap-2">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              当前密码
            </label>
            <input
              type="password"
              value={form.currentPassword}
              onChange={(e) => setForm({ ...form, currentPassword: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="输入当前密码"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              新密码
            </label>
            <input
              type="password"
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="输入新密码（至少6位）"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              确认新密码
            </label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="再次输入新密码"
            />
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 disabled:opacity-50"
            >
              {loading ? '修改中...' : '确认修改'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
