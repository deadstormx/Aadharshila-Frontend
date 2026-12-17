import ConstructionProcessSection from "../sections/homepage/ConstructionProcessSection";
import ActiveFestivalBanner from "../components/festivals/ActiveFestivalBanner";
import ContactCTASection from "../sections/homepage/ContactCTASection";
import FeaturedProjectsSection from "../sections/homepage/FeaturedProjectsSection";
import HeroSection from "../sections/homepage/HeroSection";
import IntroductionSection from "../sections/homepage/IntroductionSection";
import ServicesSection from "../sections/homepage/ServicesSection";
import StatisticsSection from "../sections/homepage/StatisticsSection";
import TestimonialsSection from "../sections/homepage/TestimonialsSection";
import WhyChooseUsSection from "../sections/homepage/WhyChooseUsSection";
import PortfolioGatewaySection from "../sections/homepage/PortfolioGatewaySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ActiveFestivalBanner />
      <IntroductionSection />
      <FeaturedProjectsSection />
      <PortfolioGatewaySection />
      <ServicesSection />
      <ConstructionProcessSection />
      <WhyChooseUsSection />
      <StatisticsSection />
      <TestimonialsSection />
      <ContactCTASection />
    </>
  );
}
