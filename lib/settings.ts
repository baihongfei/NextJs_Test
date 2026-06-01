export type FontSize = 'small' | 'medium' | 'large';
export type Theme = 'light' | 'dark' | 'system';

export interface UserSettings {
  theme: Theme;
  sidebarCollapsed: boolean;
  twoFactorEnabled: boolean;
  language: 'zh' | 'en';
  fontSize: FontSize;
}

const SETTINGS_KEY = 'user_settings';

export const getDefaultSettings = (): UserSettings => ({
  theme: 'light',
  sidebarCollapsed: false,
  twoFactorEnabled: false,
  language: 'zh',
  fontSize: 'medium'
});

export const getSettings = (): UserSettings => {
  if (typeof window === 'undefined') {
    return getDefaultSettings();
  }
  
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return { ...getDefaultSettings(), ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }
  
  return getDefaultSettings();
};

export const saveSettings = (settings: UserSettings): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings:', error);
  }
};

export const updateSetting = <K extends keyof UserSettings>(
  key: K,
  value: UserSettings[K]
): void => {
  const current = getSettings();
  current[key] = value;
  saveSettings(current);
};
