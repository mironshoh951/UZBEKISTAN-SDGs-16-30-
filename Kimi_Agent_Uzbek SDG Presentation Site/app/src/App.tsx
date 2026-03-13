import { useLanguage } from '@/hooks/useLanguage';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { ContentSection } from '@/sections/ContentSection';
import { Footer } from '@/sections/Footer';
import './App.css';

// Section data
const sections = [
  {
    id: 'section-1-1',
    uzTitle: '1.1. Global maqsadlar',
    uzContent: '2015-yilda BMT tomonidan qabul qilingan 17 ta maqsad butun dunyoda qashshoqlikka barham berish va sayyoramizni asrashga qaratilgan.',
    enTitle: '1.1. The Global Goals',
    enContent: 'Adopted by the UN in 2015, the 17 goals aim to eradicate poverty and protect our planet globally.',
    image: '/images/un-assembly.jpg',
    imageAlt: 'UN General Assembly',
    layout: 'text-left' as const,
  },
  {
    id: 'section-1-2',
    uzTitle: '1.2. O\'zbekistonning milliy strategiyasi',
    uzContent: 'O\'zbekiston 16 ta milliy maqsad va 125 ta vazifani qabul qildi. Joriy "O\'zbekiston – 2030" strategiyasi ushbu xalqaro maqsadlar bilan to\'liq uyg\'unlashtirilgan.',
    enTitle: '1.2. Uzbekistan\'s National Strategy',
    enContent: 'Uzbekistan adopted 16 national goals and 125 targets. The current "Uzbekistan - 2030" strategy is fully harmonized with these international objectives.',
    image: '/images/uzbekistan-government.jpg',
    imageAlt: 'Uzbekistan Government Building',
    layout: 'text-right' as const,
  },
  {
    id: 'section-2-1',
    uzTitle: '2.1. Kambag\'allikka barham berish (1-maqsad)',
    uzContent: 'Kuchli ijtimoiy himoya tizimi va "Ijtimoiy reestr" orqali aholining zaif qatlamlarini qo\'llab-quvvatlash hamda kambag\'allik darajasini keskin qisqartirish.',
    enTitle: '2.1. Eradicating Poverty (Goal 1)',
    enContent: 'Supporting vulnerable populations and sharply reducing poverty rates through a robust social protection system and the "Social Registry".',
    image: '/images/social-service.jpg',
    imageAlt: 'Social Service Center',
    layout: 'text-left' as const,
  },
  {
    id: 'section-2-2',
    uzTitle: '2.2. Munosib ish o\'rinlari va YaIM o\'sishi (8-maqsad)',
    uzContent: '2030-yilgacha aholi jon boshiga YaIM hajmini 2,6 baravar oshirish, norasmiy bandlikni kamaytirish va barqaror iqtisodiy o\'sishni ta\'minlash.',
    enTitle: '2.2. Decent Work and GDP Growth (Goal 8)',
    enContent: 'Increasing GDP per capita by 2.6 times by 2030, reducing informal employment, and ensuring sustainable economic growth.',
    image: '/images/gdp-growth.jpg',
    imageAlt: 'Economic Growth Chart',
    layout: 'text-right' as const,
  },
  {
    id: 'section-2-3',
    uzTitle: '2.3. Sanoat va Infratuzilma (9-maqsad)',
    uzContent: 'Raqamli iqtisodiyotga o\'tish, transport-logistika tarmoqlarini xalqaro standartlarga moslashtirish va innovatsion sanoatlashtirish.',
    enTitle: '2.3. Industry and Infrastructure (Goal 9)',
    enContent: 'Transitioning to a digital economy, adapting transport and logistics networks to international standards, and innovative industrialization.',
    image: '/images/logistics-hub.jpg',
    imageAlt: 'Modern Logistics Hub',
    layout: 'text-left' as const,
  },
  {
    id: 'section-3-1',
    uzTitle: '3.1. Sifatli ta\'lim va Sog\'liqni saqlash (3, 4-maqsadlar)',
    uzContent: 'Oliy ta\'lim qamrovini kengaytirish, zamonaviy mutaxassislarni tayyorlash va barcha uchun sifatli tibbiy xizmatlarni ta\'minlash.',
    enTitle: '3.1. Quality Education and Health (Goals 3, 4)',
    enContent: 'Expanding higher education coverage, training modern specialists, and ensuring quality healthcare services for all.',
    image: '/images/university-lab.jpg',
    imageAlt: 'University Laboratory',
    layout: 'text-right' as const,
  },
  {
    id: 'section-3-2',
    uzTitle: '3.2. Gender tengligi (5-maqsad)',
    uzContent: 'Xotin-qizlarning iqtisodiyot, boshqaruv va siyosiy hayotdagi faol ishtirokini ta\'minlash.',
    enTitle: '3.2. Gender Equality (Goal 5)',
    enContent: 'Ensuring the active participation of women in the economy, management, and political life.',
    image: '/images/women-business.jpg',
    imageAlt: 'Women in Business',
    layout: 'text-left' as const,
  },
  {
    id: 'section-4-1',
    uzTitle: '4.1. Suv resurslari va Yashil energiya (6, 7-maqsadlar)',
    uzContent: 'Suvni tejaydigan texnologiyalarni joriy etish va energetika balansida quyosh va shamol elektr stansiyalari ulushini oshirish.',
    enTitle: '4.1. Water Resources and Green Energy (Goals 6, 7)',
    enContent: 'Implementing water-saving technologies and increasing the share of solar and wind power plants in the energy balance.',
    image: '/images/green-energy.webp',
    imageAlt: 'Green Energy',
    layout: 'text-right' as const,
  },
  {
    id: 'section-4-2',
    uzTitle: '4.2. Iqlim o\'zgarishi va Orolbo\'yi (13, 15-maqsadlar)',
    uzContent: '"Yashil makon" loyihasi doirasida o\'rmonlashtirish va Orol dengizi hududini ekologik innovatsiyalar zonasiga aylantirish.',
    enTitle: '4.2. Climate Change and the Aral Sea (Goals 13, 15)',
    enContent: 'Afforestation under the "Yashil Makon" (Green Nation) project and transforming the Aral Sea region into a zone of ecological innovations.',
    image: '/images/aral-sea.jpg',
    imageAlt: 'Aral Sea Restoration',
    layout: 'text-left' as const,
  },
  {
    id: 'section-5-1',
    uzTitle: '5.1. Qonun ustuvorligi (16-maqsad)',
    uzContent: 'Korrupsiyaga qarshi kurashish, shaffoflikni oshirish va xalqqa xizmat qiluvchi elektron hukumat (E-hukumat) tizimini mustahkamlash.',
    enTitle: '5.1. Rule of Law (Goal 16)',
    enContent: 'Combating corruption, increasing transparency, and strengthening the e-government system that serves the people.',
    image: '/images/e-government.png',
    imageAlt: 'E-Government',
    layout: 'text-right' as const,
  },
  {
    id: 'section-5-2',
    uzTitle: '5.2. Global hamkorlik (17-maqsad)',
    uzContent: 'Xorijiy investitsiyalarni jalb qilish, xalqaro moliya institutlari va jahon hamjamiyati bilan eksport-import aloqalarini kengaytirish.',
    enTitle: '5.2. Global Partnerships (Goal 17)',
    enContent: 'Attracting foreign investments and expanding export-import relations with international financial institutions and the global community.',
    image: '/images/business-partnership.jpg',
    imageAlt: 'Global Partnership',
    layout: 'text-left' as const,
  },
];

function App() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-black">
      <Header language={language} onToggleLanguage={toggleLanguage} />
      
      <main>
        <Hero language={language} />
        
        {sections.map((section) => (
          <ContentSection
            key={section.id}
            id={section.id}
            language={language}
            uzTitle={section.uzTitle}
            uzContent={section.uzContent}
            enTitle={section.enTitle}
            enContent={section.enContent}
            image={section.image}
            imageAlt={section.imageAlt}
            layout={section.layout}
          />
        ))}
        
        <Footer language={language} />
      </main>
    </div>
  );
}

export default App;
