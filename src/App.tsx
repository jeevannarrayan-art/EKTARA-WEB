import { useState } from 'react';
import { AboutStudioSection } from './components/AboutStudioSection';
import { AcademySection } from './components/AcademySection';
import { ContactSection, type InquiryMode } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductionPartnerSection } from './components/ProductionPartnerSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('production');
  const [inquiryTopic, setInquiryTopic] = useState<string>('Line Production');

  const navigateToInquiry = (mode: InquiryMode, topic: string) => {
    setInquiryMode(mode);
    setInquiryTopic(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAFAFA] text-[#111113] flex flex-col">
      <Header onBookConsultation={() => navigateToInquiry('production', 'Line Production')} />

      <main className="flex-1">
        <HeroSection
          onHireLineProducer={() => navigateToInquiry('production', 'Line Production')}
        />

        <ProductionPartnerSection
          onSelectProductionInquiry={(subject) => navigateToInquiry('production', subject)}
        />

        <ServicesSection
          onInquireService={(serviceTitle) => navigateToInquiry('service', serviceTitle)}
        />

        <AcademySection
          onEnrollWorkshop={(workshopTitle) => navigateToInquiry('workshop', workshopTitle)}
        />

        <AboutStudioSection />

        <ContactSection
          selectedMode={inquiryMode}
          selectedTopic={inquiryTopic}
          onModeChange={(mode) => setInquiryMode(mode)}
        />
      </main>

      <Footer />
    </div>
  );
}
