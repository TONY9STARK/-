import {createContext, useContext, useState, useEffect, ReactNode} from 'react';
import {strings, TranslationStrings} from '../data/strings';

export type Lang = 'ar' | 'en';

interface LanguageContextProps {
  language: Lang;
  toggleLanguage: () => void;
  t: TranslationStrings;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguage] = useState<Lang>(() => {
    const saved = localStorage.getItem('app_language');
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
    return 'ar'; // Default to Arabic as requested!
  });

  // Automatically update the document attributes when changes occur
  useEffect(() => {
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('lang', language);
    htmlElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    localStorage.setItem('app_language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const value = {
    language,
    toggleLanguage,
    t: strings[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
