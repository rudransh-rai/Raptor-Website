"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Factory, ShieldCheck, Snowflake, Truck } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StartProjectButton } from "@/components/StartProjectButton";

const features = [
  {
    icon: Truck,
    title: "Real-Time Supply Chain Tracking",
    body: "Real-time tracking across production, inventory, and logistics.",
    detail: "Real-time supply chain intelligence for greater visibility across production, inventory and logistics.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control via Computer Vision",
    body: "Computer vision systems that automate visual quality inspection.",
    detail: "Computer vision systems that automate visual inspection and identify quality issues at production speed.",
  },
  {
    icon: Factory,
    title: "Demand-Aware Production Scheduling",
    body: "Production schedules that adapt to real-time demand signals.",
    detail: "Production intelligence that aligns manufacturing schedules with changing demand.",
  },
  {
    icon: Snowflake,
    title: "Cold Chain IoT Monitoring",
    body: "Connected sensors monitoring temperature-sensitive storage and transport.",
    detail: "Connected cold-chain monitoring that keeps temperature-sensitive operations visible in real time.",
  },
];

export function FoodBeveragesSection() {
  const [showSolutions, setShowSolutions] = useState(false);

  return (
    <Section background="white" id="food-beverages">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* ── LEFT: Text content ── */}
          <div className="max-w-[560px]">

            <h2 className="font-dot text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.9] text-black">
              FOOD &<br />BEVERAGES
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <div className="mt-9 space-y-2 font-sans text-[15px] leading-7 text-text-secondary">
              <p className="text-black">
                Supply chain intelligence and quality assurance systems.
              </p>
              <p>
                We create intelligent systems that optimize production, ensure
                food safety, reduce waste, and deliver excellence across every
                step.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="border-b border-grey-divider pb-7">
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
              className="mt-8 inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[356px]"
            >
              <span>EXPLORE FOOD & BEVERAGES SOLUTIONS</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${showSolutions ? "rotate-180" : ""}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            {showSolutions && (
              <div className="animate-hero-in mt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {features.map((feature) => (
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

          {/* ── RIGHT: Visual ── */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative mx-auto w-full lg:mx-0">
              {/* Corner brackets */}
              <div className="pointer-events-none absolute top-0 left-0 z-10 h-8 w-8 border-t border-l border-olive/40" aria-hidden="true" />
              <div className="pointer-events-none absolute top-0 right-0 z-10 h-8 w-8 border-t border-r border-olive/40" aria-hidden="true" />
              <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-8 w-8 border-b border-l border-olive/40" aria-hidden="true" />
              <div className="pointer-events-none absolute right-0 bottom-0 z-10 h-8 w-8 border-r border-b border-olive/40" aria-hidden="true" />

              {/* Side padding keeps image clear of the edge cards */}
              <div className="px-5 py-3 sm:px-7 sm:py-4">
                <Image
                  src="/images/food-beverages.png"
                  alt="Industrial food and beverage processing system"
                  width={1024}
                  height={1024}
                  sizes="(min-width: 1024px) 600px, 92vw"
                  className="h-auto w-full object-contain"
                  priority={false}
                />
              </div>

              {/* Card: Production Rate (top-right) */}
              <div className="absolute top-4 right-0 z-20 w-[148px] border border-grey-divider bg-white px-3.5 py-3 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
                <p className="font-sans text-[7px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
                  Production Rate
                </p>
                <p className="mt-2 font-sans text-[20px] font-bold leading-none tracking-tight text-black">
                  2,340
                  <span className="text-[11px] font-medium text-text-secondary"> u/hr</span>
                </p>
                <p className="mt-2 font-sans text-[9px] font-semibold text-olive-dark">↑ 14.2%</p>
              </div>

              {/* Card: Quality Score (bottom-left) */}
              <div className="absolute bottom-4 left-0 z-20 w-[148px] border border-grey-divider bg-white px-3.5 py-3 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
                <p className="font-sans text-[7px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
                  Quality Score
                </p>
                <p className="mt-2 font-sans text-[20px] font-bold leading-none tracking-tight text-black">
                  98.9%
                </p>
                <p className="mt-2 font-sans text-[9px] font-semibold text-olive-dark">Compliant</p>
              </div>

              {/* Card: Waste Reduction (bottom-right) */}
              <div className="absolute bottom-4 right-0 z-20 w-[148px] border border-grey-divider bg-white px-3.5 py-3 shadow-[0_1px_6px_rgba(0,0,0,0.06)]">
                <p className="font-sans text-[7px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
                  Waste Reduction
                </p>
                <p className="mt-2 font-sans text-[20px] font-bold leading-none tracking-tight text-black">
                  31%
                </p>
                <p className="mt-2 font-sans text-[9px] font-semibold text-olive-dark">↓ Optimized</p>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
}
