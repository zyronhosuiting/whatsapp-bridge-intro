import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import WhySection from '@/components/landing/WhySection';
import AdapterSection from '@/components/landing/AdapterSection';
import CapabilitiesSection from '@/components/landing/CapabilitiesSection';
import UseCasesSection from '@/components/landing/UseCasesSection';
import ArchitectureSection from '@/components/landing/ArchitectureSection';
import TechSection from '@/components/landing/TechSection';
import DifferenceSection from '@/components/landing/DifferenceSection';

const IMAGES = {
  adapter: '/images/adapter.png',
  property: '/images/property.png',
  booking: '/images/booking.png',
  knowledge: '/images/knowledge.png',
  dashboard: '/images/dashboard.png',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <WhySection />
      <AdapterSection />
      <CapabilitiesSection />
      <UseCasesSection images={{
        property: IMAGES.property,
        booking: IMAGES.booking,
        knowledge: IMAGES.knowledge,
      }} />
      <ArchitectureSection />
      <TechSection dashboardImage={IMAGES.dashboard} />
      <DifferenceSection />

    </div>
  );
}