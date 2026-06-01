'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../context/AuthContext';

export default function ProfilePage() {
  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t('personalInfo')}</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-600 mb-4">
            <img 
              src={'https://picsum.photos/200'} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-xl font-medium text-gray-800 dark:text-white">{user?.username}</h3>
          <p className="text-gray-500 dark:text-gray-400">{user?.role}</p>
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{t('personalInfo')}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg transition-colors">
              <label className="text-sm text-gray-500 dark:text-gray-400 block mb-1">{t('username')}</label>
              <p className="text-gray-800 dark:text-white">{user?.username}</p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg transition-colors">
              <label className="text-sm text-gray-500 dark:text-gray-400 block mb-1">{t('email')}</label>
              <p className="text-gray-800 dark:text-white">{user?.username}@example.com</p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg transition-colors">
              <label className="text-sm text-gray-500 dark:text-gray-400 block mb-1">ID</label>
              <p className="text-gray-800 dark:text-white">{user?.id}</p>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg transition-colors">
              <label className="text-sm text-gray-500 dark:text-gray-400 block mb-1">{t('role')}</label>
              <p className="text-gray-800 dark:text-white">{user?.role}</p>
            </div>
          </div>
          
          <button className="mt-6 bg-blue-600 dark:bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors">
            {t('editPersonalInfo')}
          </button>
        </div>
      </div>
    </div>
  );
}
