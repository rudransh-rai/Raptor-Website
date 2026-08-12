import type { Metadata } from "next";
import { AgricultureSection } from "@/components/AgricultureSection";
import { RetailSection } from "@/components/RetailSection";
import { EducationSection } from "@/components/EducationSection";
import { HealthcareSection } from "@/components/HealthcareSection";
import { FoodBeveragesSection } from "@/components/FoodBeveragesSection";
import { IoTDroneSection } from "@/components/IoTDroneSection";

export const metadata: Metadata = {
  title: "Industries | Raptor Technologies",
  description:
    "Industries Raptor Technologies serves — agriculture, retail, education, healthcare, food & beverages, and IoT/drone tech.",
};

export default function IndustriesPage() {
  return (
    <>
      <AgricultureSection />
      <RetailSection />
      <EducationSection />
      <HealthcareSection />
      <FoodBeveragesSection />
      <IoTDroneSection />
    </>
  );
}
