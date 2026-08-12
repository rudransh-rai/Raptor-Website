"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, ChevronDown, HeartPulse, ShieldCheck, Workflow } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StartProjectButton } from "@/components/StartProjectButton";

const healthcareFeatures = [
  {
    icon: HeartPulse,
    title: "Patient Data Integration & Analytics",
    body: "Connected patient data and analytics across care systems.",
    detail: "Connected healthcare data systems that turn fragmented patient information into actionable intelligence.",
  },
  {
    icon: Activity,
    title: "Diagnostic Support AI",
    body: "AI-assisted intelligence that supports clinical decision-making.",
    detail: "AI-assisted clinical intelligence designed to support faster, data-driven diagnostic decisions.",
  },
  {
    icon: Workflow,
    title: "Hospital Workflow Automation",
    body: "Automated workflows that streamline hospital operations.",
    detail: "Intelligent workflow automation that streamlines complex hospital operations.",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance Systems",
    body: "Systems that improve compliance visibility and operational control.",
    detail: "Technology-enabled compliance systems designed to improve visibility, consistency and operational control.",
  },
];

export function HealthcareSection() {
  const [showSolutions, setShowSolutions] = useState(false);

  return (
    <Section background="white" id="healthcare">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-20">
          <div className="order-2 flex justify-center md:justify-end">
            <div className="relative w-full max-w-[600px]">
              <div
                className="pointer-events-none absolute top-0 left-0 z-10 h-8 w-8 border-t border-l border-olive/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-0 right-0 z-10 h-8 w-8 border-t border-r border-olive/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-0 left-0 z-10 h-8 w-8 border-b border-l border-olive/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute right-0 bottom-0 z-10 h-8 w-8 border-r border-b border-olive/45"
                aria-hidden="true"
              />
              <Image
                src="/images/healthcare.png"
                alt="Healthcare systems dashboard"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 600px, 92vw"
                className="h-auto w-full max-w-[600px] object-contain"
                priority={false}
              />
            </div>
          </div>

          <div className="order-1 max-w-[560px]">

            <h2 className="font-dot text-[clamp(3rem,6vw,5.15rem)] leading-[0.9] text-black">
              HEALTHCARE
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <div className="mt-9 space-y-2 font-sans text-[15px] leading-7 text-text-secondary">
              <p className="text-black">Clinical intelligence and operational automation for health systems.</p>
            </div>

            <p className="mt-6 max-w-[540px] font-sans text-[15px] leading-7 text-text-secondary md:text-base md:leading-8">
              We develop secure, interoperable solutions that empower healthcare
              providers, streamline operations, and improve patient outcomes.
            </p>

            <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {healthcareFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="border-b border-grey-divider pb-7"
                  >
                    <div className="mb-4 flex items-center gap-4">
                      <Icon
                        className="h-6 w-6 text-olive-dark"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                      <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="max-w-[230px] font-sans text-[13px] leading-6 text-text-secondary">
                      {feature.body}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowSolutions((prev) => !prev)}
              aria-expanded={showSolutions}
              className="mt-8 inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[306px]"
            >
              <span>EXPLORE HEALTHCARE SOLUTIONS</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${showSolutions ? "rotate-180" : ""}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            {showSolutions && (
              <div className="animate-hero-in mt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {healthcareFeatures.map((feature) => (
                    <div
                      key={feature.title}
                      className="border border-grey-divider border-l-2 border-l-olive bg-white px-5 py-4"
                    >
                      <h4 className="font-sans text-[12px] font-semibold tracking-[0.1em] text-black uppercase">
                        {feature.title}
                      </h4>
                      <p className="mt-2 font-sans text-[12.5px] leading-5 text-text-secondary">
                        {feature.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <StartProjectButton className="mt-4 inline-flex h-[42px] w-full items-center justify-center border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[200px]">
                  CONTACT SALES
                </StartProjectButton>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
