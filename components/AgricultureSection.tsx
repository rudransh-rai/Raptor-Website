"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Droplets, Leaf, Navigation, ScanSearch } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StartProjectButton } from "@/components/StartProjectButton";

const agricultureFeatures = [
  {
    icon: ScanSearch,
    title: "IoT Soil & Climate Monitoring",
    body: "Real-time monitoring of soil and environmental conditions using connected sensors.",
    detail: "Connected soil and climate intelligence that gives growers real-time visibility into field conditions.",
  },
  {
    icon: Navigation,
    title: "Drone-Based Crop Analytics",
    body: "Drones and aerial imagery that analyze crop conditions across large areas.",
    detail: "Drone-powered crop intelligence that turns aerial data into actionable field insights.",
  },
  {
    icon: Leaf,
    title: "Yield Prediction Models",
    body: "AI and ML models that estimate expected crop yield from field data.",
    detail: "Predictive models that transform agricultural data into more informed production forecasts.",
  },
  {
    icon: Droplets,
    title: "Automated Irrigation Systems",
    body: "Intelligent irrigation driven by real-time field conditions and sensor data.",
    detail: "Intelligent irrigation systems that respond to real-time field conditions and optimize water delivery.",
  },
];

export function AgricultureSection() {
  const [showSolutions, setShowSolutions] = useState(false);

  return (
    <Section background="white" id="agriculture">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <div className="relative w-full max-w-[500px] lg:max-w-[600px]">
              <div
                className="pointer-events-none absolute top-0 left-0 h-8 w-8 border-t border-l border-olive/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute top-0 right-0 h-8 w-8 border-t border-r border-olive/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l border-olive/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute right-0 bottom-0 h-8 w-8 border-r border-b border-olive/45"
                aria-hidden="true"
              />
              <Image
                src="/images/agriculture.png"
                alt=""
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 600px, 92vw"
                className="h-auto w-full max-w-[500px] object-contain mix-blend-multiply lg:max-w-[600px]"
              />
            </div>
          </div>

          <div className="order-1 max-w-[560px] lg:order-2 lg:ml-auto">

            <h2 className="font-dot text-[clamp(3rem,6vw,5.15rem)] leading-[0.9] text-black">
              AGRICULTURE
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <div className="mt-9 space-y-2 font-sans text-[15px] leading-7 text-text-secondary">
              <p className="text-black">Precision farming enabled by sensors, AI, and real-time data.</p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {agricultureFeatures.map((feature) => {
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
              className="mt-8 inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[286px]"
            >
              <span>EXPLORE AGRICULTURE SOLUTIONS</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${showSolutions ? "rotate-180" : ""}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            {showSolutions && (
              <div className="animate-hero-in mt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {agricultureFeatures.map((feature) => (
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
