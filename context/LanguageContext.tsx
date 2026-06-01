'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import i18n from '../i18n';

interface LanguageContextType {
  language: 'zh' | 'en';
  changeLanguage: (lang: 'zh' | 'en') => void;
  isInitialized: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<'zh' | 'en'>('zh');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initLanguage = () => {
      const storedLang = localStorage.getItem('i18nextLng') as 'zh' | 'en';
      const detectedLang = (storedLang || 'zh') as 'zh' | 'en';
      setLanguage(detectedLang);
      i18n.changeLanguage(detectedLang);
      setIsInitialized(true);
    };

    initLanguage();
  }, []);

  const changeLanguage = (lang: 'zh' | 'en') => {
    i18n.changeLanguage(lang);
    setLanguage(lang);
    localStorage.setItem('i18nextLng', lang);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, isInitialized }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
