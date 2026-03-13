import { useEffect, useState } from 'react';
import type { Language } from '@/types';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
}

export function Header({ language, onToggleLanguage }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in header after page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 glass-header transition-opacity duration-800 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ height: '64px' }}
    >
      <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6 lg:px-12">
        {/* Logo / Speaker Info */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
            {/* Circular avatar placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary">Speaker</span>
            <span className="text-sm font-medium">Mironshoh Temirov</span>
          </div>
        </div>

        {/* Language Toggle */}
        <button
          onClick={onToggleLanguage}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300"
          aria-label="Toggle language"
        >
          <span
            className={`text-sm font-medium transition-opacity duration-300 ${
              language === 'uz' ? 'opacity-100' : 'opacity-50'
            }`}
          >
            UZ
          </span>
          <span className="text-secondary">/</span>
          <span
            className={`text-sm font-medium transition-opacity duration-300 ${
              language === 'en' ? 'opacity-100' : 'opacity-50'
            }`}
          >
            EN
          </span>
        </button>
      </div>
    </header>
  );
}
