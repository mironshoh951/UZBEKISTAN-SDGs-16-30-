import { useEffect, useRef } from 'react';
import type { Language } from '@/types';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px',
      }
    );

    observer.observe(footer);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="py-20 px-6 lg:px-12 border-t border-white/10 reveal-element"
    >
      <div className="max-w-[1200px] mx-auto text-center">
        {/* Uzbek Content */}
        <div className={`lang-content ${language === 'uz' ? 'active' : ''}`}>
          <h3 className="text-section-title text-white mb-4">
            O'zbekiston - 2030
          </h3>
          <p className="text-body text-secondary">
            Barqaror kelajak sari
          </p>
        </div>

        {/* English Content */}
        <div className={`lang-content ${language === 'en' ? 'active' : ''}`}>
          <h3 className="text-section-title text-white mb-4">
            Uzbekistan - 2030
          </h3>
          <p className="text-body text-secondary">
            Towards a sustainable future
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-sm text-secondary">
            © 2024
          </p>
        </div>
      </div>
    </footer>
  );
}
