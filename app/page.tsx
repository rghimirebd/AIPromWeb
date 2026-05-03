import { FaqSection } from "@/components/site/faq";
import { FloatingCta } from "@/components/site/floating-cta";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import {
  BenefitsServicesSection,
  BonusesProofSection,
  FinalCtaSection,
  HookSection,
  ObjectionSection,
  ProblemSolutionSection,
  ProcessSection,
  StepsSection,
  TestimonialsSection,
} from "@/components/site/sections";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main>
        <Hero />
        <HookSection />
        <ProblemSolutionSection />
        <StepsSection />
        <BenefitsServicesSection />
        <BonusesProofSection />
        <TestimonialsSection />
        <ProcessSection />
        <ObjectionSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingCta />
    </div>
  );
}
