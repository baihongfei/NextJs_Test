'use client';

import { AuthProvider } from '../context/AuthContext';
import { LanguageProvider } from '../context/LanguageContext';
import I18nProvider from '../components/I18nProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <LanguageProvider>
        <AuthProvider>
          {children}
        </AuthProvider>
      </LanguageProvider>
    </I18nProvider>
  );
}
