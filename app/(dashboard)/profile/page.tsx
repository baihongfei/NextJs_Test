'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { t } = useTranslation();
  const [userInfo, setUserInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 获取用户信息
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const res = await fetch('/api/user');
        const data = await res.json();
        if (data.success) {
          setUserInfo(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch user info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('profile')}</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* 头像区域 */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200 mb-4">
            <img 
              src={userInfo?.avatar || 'https://picsum.photos/200'} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-xl font-medium text-gray-800">{userInfo?.username}</h3>
          <p className="text-gray-500">{userInfo?.role}</p>
        </div>

        {/* 个人信息 */}
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('personalInfo')}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="text-sm text-gray-500 block mb-1">用户名</label>
              <p className="text-gray-800">{userInfo?.username}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="text-sm text-gray-500 block mb-1">邮箱</label>
              <p className="text-gray-800">{userInfo?.email}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="text-sm text-gray-500 block mb-1">用户ID</label>
              <p className="text-gray-800">{userInfo?.id}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="text-sm text-gray-500 block mb-1">创建时间</label>
              <p className="text-gray-800">{userInfo?.createTime}</p>
            </div>
          </div>
          
          {/* 编辑按钮 */}
          <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            编辑个人信息
          </button>
        </div>
      </div>
    </div>
  );
}