'use client';

import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../context/LanguageContext';

export default function SettingsPage() {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('settings')}</h1>
      
      <div className="max-w-2xl">
        {/* 语言设置 */}
        <div className="mb-8 border-b pb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('language')}</h2>
          
          <div className="flex gap-4">
            <button
              onClick={() => changeLanguage('zh')}
              className={`px-6 py-3 rounded-lg border ${
                language === 'zh' 
                  ? 'border-blue-600 bg-blue-50 text-blue-600' 
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              } transition-colors`}
            >
              {t('chinese')}
            </button>
            
            <button
              onClick={() => changeLanguage('en')}
              className={`px-6 py-3 rounded-lg border ${
                language === 'en' 
                  ? 'border-blue-600 bg-blue-50 text-blue-600' 
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              } transition-colors`}
            >
              {t('english')}
            </button>
          </div>
        </div>

        {/* 其他设置项示例 */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">界面设置</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-gray-700">暗色模式</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <label className="text-gray-700">侧边栏默认折叠</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">安全设置</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-gray-700">开启两步验证</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <button className="text-blue-600 hover:text-blue-800 text-sm">修改密码</button>
            </div>
          </div>
        </div>

        {/* 保存按钮 */}
        <button className="mt-8 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          保存设置
        </button>
      </div>
    </div>
  );
}