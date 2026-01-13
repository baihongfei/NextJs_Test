// i18n/index.ts
'use client'; // 必须加！标记为客户端组件，避免服务端执行
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import zh from './zh.json';
import en from './en.json';

i18n
  .use(LanguageDetector) // 依赖浏览器API，必须在客户端执行
  .use(initReactI18next) // 依赖React Context，必须在客户端执行
  .init({
    resources: {
      en: { translation: en },
      zh: { translation: zh }
    },
    fallbackLng: 'zh',
    debug: false,
    interpolation: {
      escapeValue: false // React已处理XSS
    },
    // 修复语言检测的缓存问题（可选，增强稳定性）
    detection: {
      order: ['localStorage', 'cookie', 'navigator'],
      caches: ['localStorage', 'cookie'],
      excludeCacheFor: ['cimode'] // 排除调试模式
    }
  });

export default i18n;