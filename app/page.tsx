import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { AgricultureSection } from "@/components/AgricultureSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { EducationSection } from "@/components/EducationSection";
import { FoodBeveragesSection } from "@/components/FoodBeveragesSection";
import { HealthcareSection } from "@/components/HealthcareSection";
import { IoTDroneSection } from "@/components/IoTDroneSection";
import { CTASection } from "@/components/CTASection";
import { ProcessSection } from "@/components/ProcessSection";
import { RetailSection } from "@/components/RetailSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <CapabilitiesSection />
      <AgricultureSection />
      <RetailSection />
      <EducationSection />
      <HealthcareSection />
      <FoodBeveragesSection />
      <IoTDroneSection />
      <ProcessSection />
      <CTASection />
    </>
  );
}
