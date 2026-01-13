'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../context/AuthContext';
import { AlertCircle, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const { t } = useTranslation();
  const { login, loading } = useAuth();
  const [form, setForm] = useState({
    username: '',
    password: '',
    remember: false
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    if (!form.username) {
      setError(t('required'));
      return;
    }
    if (!form.password) {
      setError(t('required'));
      return;
    }
    
    setSubmitting(true);
    setError('');
    
    try {
      const result = await login(form.username, form.password, form.remember);
      if (!result.success) {
        setError(t(result.message));
      }
    } catch (err) {
      setError('Network error');
    } finally {
      // 🌟 确保无论成功/失败都重置submitting状态
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">{t('adminSystem')}</h1>
          <p className="text-gray-500 mt-2">{t('welcome')}</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('username')}
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder={t('username')}
              disabled={submitting || loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('password')}
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder={t('password')}
              disabled={submitting || loading}
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                disabled={submitting || loading}
              />
              <span className="text-sm text-gray-600">{t('rememberMe')}</span>
            </label>
            <Link href="#" className="text-sm text-blue-600 hover:text-blue-800">
              {t('forgotPassword')}
            </Link>
          </div>

          <button
            type="submit"
            disabled={submitting || loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            {submitting || loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                {t('login')}...
              </>
            ) : (
              t('login')
            )}
          </button>

          <div className="text-center text-sm text-gray-600 mt-4">
            {t('noAccount')}{' '}
            <Link href="/register" className="text-blue-600 hover:text-blue-800 font-medium">
              {t('register')}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}