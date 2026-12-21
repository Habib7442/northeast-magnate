import { Hero } from "@/components/sections/home/hero/Hero";
import { LoanTypes } from "@/components/sections/home/loan-types/LoanTypes";
import { HowItWorks } from "@/components/sections/home/how-it-works/HowItWorks";
import { EmiSection } from "@/components/sections/home/emi/EmiSection";

/** Home page. Sections are added in the order set in docs/DESIGN.md. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LoanTypes />
      <HowItWorks />
      <EmiSection />
    </>
  );
}
