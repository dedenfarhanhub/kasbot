import { HeroSection } from "@/components/sections/hero-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { ProductDemoSection } from "@/components/sections/product-demo-section";
import { SocialProofSection } from "@/components/sections/social-proof-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { WaitlistSection } from "@/components/sections/waitlist-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <ProblemSection />
      <ProductDemoSection />
      <SocialProofSection />
      <FeaturesSection />
      <PricingSection />
      <FaqSection />
      <WaitlistSection />
    </>
  );
}
