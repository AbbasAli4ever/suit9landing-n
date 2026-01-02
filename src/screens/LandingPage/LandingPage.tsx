import { BusinessTrustSection } from "./sections/BusinessTrustSection";
import { FAQSection } from "./sections/FAQSection";
import { FooterSection } from "./sections/FooterSection";
import { GuaranteeSection } from "./sections/GuaranteeSection";
import { HeaderSection } from "./sections/HeaderSection";
import { HeroSection } from "./sections/HeroSection";
import { ProcessStepsSection } from "./sections/ProcessStepsSection";
import { StatisticsSection } from "./sections/StatisticsSection";
import { TestimonialSection } from "./sections/TestimonialSection";

export const LandingPage = (): JSX.Element => {
  return (
    <div className="bg-[#060606] w-full min-w-[1440px] flex flex-col relative">
      <HeaderSection />
      <HeroSection />
      <StatisticsSection />
      <TestimonialSection />
      <ProcessStepsSection />
      <GuaranteeSection />
      <BusinessTrustSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
};
