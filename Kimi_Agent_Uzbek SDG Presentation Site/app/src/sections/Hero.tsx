import { useEffect, useState } from 'react';
import type { Language } from '@/types';

interface HeroProps {
  language: Language;
}

export function Hero({ language }: HeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-sdg.jpg"
          alt="Uzbekistan SDG"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 text-center">
        {/* Uzbek Content */}
        <div
          className={`lang-content ${language === 'uz' ? 'active' : ''}`}
        >
          <h1
            className={`text-hero text-white mb-6 transition-all duration-1000 ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
          >
            O'zbekiston va BMT Barqaror Rivojlanish Maqsadlari (2016-2030)
          </h1>
          <p
            className={`text-body-large text-secondary max-w-[800px] mx-auto transition-all duration-1000 delay-200 ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
          >
            Farovonlik, iqtisodiy barqarorlik va ekologik muvozanat sari yo'l.
          </p>
        </div>

        {/* English Content */}
        <div
          className={`lang-content ${language === 'en' ? 'active' : ''}`}
        >
          <h1
            className={`text-hero text-white mb-6 transition-all duration-1000 ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
          >
            Uzbekistan and the UN Sustainable Development Goals (2016-2030)
          </h1>
          <p
            className={`text-body-large text-secondary max-w-[800px] mx-auto transition-all duration-1000 delay-200 ${
              isLoaded
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionTimingFunction: 'cubic-bezier(0.23, 1, 0.32, 1)' }}
          >
            The path to prosperity, macroeconomic stability, and ecological balance.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div
          className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
