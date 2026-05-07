import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { StatsSection } from '@/components/StatsSection';
import { PhishingTypesSection } from '@/components/PhishingTypesSection';
import { RedFlagsSection } from '@/components/RedFlagsSection';
import { ProtectionSection } from '@/components/ProtectionSection';
import { NewsSection } from '@/components/NewsSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <PhishingTypesSection />
      <RedFlagsSection />
      <ProtectionSection />
      <NewsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
