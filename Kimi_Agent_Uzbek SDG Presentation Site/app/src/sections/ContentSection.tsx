import { useEffect, useRef } from 'react';
import type { Language } from '@/types';

interface ContentSectionProps {
  id: string;
  language: Language;
  uzTitle: string;
  uzContent: string;
  enTitle: string;
  enContent: string;
  image: string;
  imageAlt: string;
  layout: 'text-left' | 'text-right';
}

export function ContentSection({
  id,
  language,
  uzTitle,
  uzContent,
  enTitle,
  enContent,
  image,
  imageAlt,
  layout,
}: ContentSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    const imageEl = imageRef.current;

    if (!section || !textEl || !imageEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            textEl.classList.add('revealed');
            setTimeout(() => {
              imageEl.classList.add('revealed');
            }, 150);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px',
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  const isTextLeft = layout === 'text-left';

  return (
    <section
      ref={sectionRef}
      id={id}
      className="py-[200px] px-6 lg:px-12"
    >
      <div className="max-w-[1200px] mx-auto">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            isTextLeft ? '' : 'lg:flex-row-reverse'
          }`}
        >
          {/* Text Content */}
          <div
            ref={textRef}
            className={`reveal-element ${isTextLeft ? 'lg:order-1' : 'lg:order-2'}`}
          >
            {/* Uzbek Content */}
            <div className={`lang-content ${language === 'uz' ? 'active' : ''}`}>
              <h2 className="text-subsection-title text-white mb-6">
                {uzTitle}
              </h2>
              <p className="text-body-large text-secondary">
                {uzContent}
              </p>
            </div>

            {/* English Content */}
            <div className={`lang-content ${language === 'en' ? 'active' : ''}`}>
              <h2 className="text-subsection-title text-white mb-6">
                {enTitle}
              </h2>
              <p className="text-body-large text-secondary">
                {enContent}
              </p>
            </div>
          </div>

          {/* Image */}
          <div
            ref={imageRef}
            className={`reveal-element ${isTextLeft ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="relative overflow-hidden rounded-[20px] shadow-2xl image-hover">
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-auto object-cover aspect-[4/3]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
