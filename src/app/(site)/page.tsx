import { Hero } from "@/components/sections/home/hero/Hero";
import { LoanTypes } from "@/components/sections/home/loan-types/LoanTypes";
import { HowItWorks } from "@/components/sections/home/how-it-works/HowItWorks";
import { EmiSection } from "@/components/sections/home/emi/EmiSection";
import { WhyUs } from "@/components/sections/home/why-us/WhyUs";
import { ConsultationBand } from "@/components/sections/home/consultation/ConsultationBand";
import { Faq } from "@/components/sections/home/faq/Faq";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";

/** Home page. Sections are added in the order set in docs/DESIGN.md. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LoanTypes />
      <HowItWorks />
      <EmiSection />
      <WhyUs />
      <ConsultationBand />
      <Faq />
      <FinalCta />
    </>
  );
}
