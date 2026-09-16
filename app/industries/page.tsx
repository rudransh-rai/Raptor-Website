import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { AgricultureSection } from "@/components/AgricultureSection";
import { RetailSection } from "@/components/RetailSection";
import { EducationSection } from "@/components/EducationSection";
import { HealthcareSection } from "@/components/HealthcareSection";
import { FoodBeveragesSection } from "@/components/FoodBeveragesSection";
import { IoTDroneSection } from "@/components/IoTDroneSection";

const title = "Industries";
const description =
  "Industries Raptor Technologies serves — agriculture, retail, education, healthcare, food & beverages, and IoT/drone tech.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/industries" },
  openGraph: { title, description, url: "/industries" },
  twitter: { title, description },
};

export default function IndustriesPage() {
  return (
    <>
      <Section background="white">
        <Container>
          <div className="max-w-[640px]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
              WHERE WE OPERATE
            </p>
            <h1 className="mt-5 font-dot text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.88] text-black">
              INDUSTRIES <span className="text-olive">WE SERVE.</span>
            </h1>
            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />
            <p className="mt-9 font-sans text-[15px] leading-7 text-text-secondary">
              Every industry runs on its own constraints. We build systems
              tailored to how each one actually operates — from field sensors
              to hospital workflows.
            </p>
          </div>
        </Container>
      </Section>

      <AgricultureSection />
      <RetailSection />
      <EducationSection />
      <HealthcareSection />
      <FoodBeveragesSection />
      <IoTDroneSection />
    </>
  );
}
