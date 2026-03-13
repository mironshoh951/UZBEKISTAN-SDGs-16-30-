import { useState, useCallback } from 'react';
import type { Language } from '@/types';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('uz');

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'uz' ? 'en' : 'uz'));
  }, []);

  const setLang = useCallback((lang: Language) => {
    setLanguage(lang);
  }, []);

  return {
    language,
    toggleLanguage,
    setLang,
    isUzbek: language === 'uz',
    isEnglish: language === 'en',
  };
}
