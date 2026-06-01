'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { getSettings, saveSettings, UserSettings } from '../lib/settings';

interface SettingsContextType {
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  isInitialized: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [settings, setSettings] = useState<UserSettings>({
    theme: 'light',
    sidebarCollapsed: false,
    twoFactorEnabled: false,
    language: 'zh',
    fontSize: 'medium'
  });
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const loadSettings = () => {
      const loadedSettings = getSettings();
      setSettings(loadedSettings);
      applyTheme(loadedSettings.theme);
      applyFontSize(loadedSettings.fontSize);
      setIsInitialized(true);
    };

    loadSettings();
  }, []);

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    saveSettings(updated);
    
    if (newSettings.theme) {
      applyTheme(newSettings.theme);
    }
    if (newSettings.fontSize) {
      applyFontSize(newSettings.fontSize);
    }
  };

  const applyTheme = (theme: 'light' | 'dark' | 'system') => {
    if (typeof window === 'undefined') return;
    
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.add(prefersDark ? 'dark' : 'light');
    } else {
      root.classList.add(theme);
    }
  };

  const applyFontSize = (fontSize: 'small' | 'medium' | 'large') => {
    if (typeof window === 'undefined') return;
    
    const root = document.documentElement;
    root.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');
    root.classList.add(`font-size-${fontSize}`);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, isInitialized }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
