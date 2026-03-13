export type Language = 'uz' | 'en';

export interface SectionData {
  id: string;
  uzTitle: string;
  uzContent: string;
  enTitle: string;
  enContent: string;
  image: string;
  imageAlt: string;
  layout: 'text-left' | 'text-right';
}

export interface HeroData {
  uzTitle: string;
  uzSubtitle: string;
  enTitle: string;
  enSubtitle: string;
  backgroundImage: string;
}
