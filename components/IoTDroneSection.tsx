"use client";

import { useState } from "react";
import Image from "next/image";
import { BarChart2, ChevronDown, Cpu, Navigation, Wifi } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StartProjectButton } from "@/components/StartProjectButton";

const features = [
  {
    icon: Wifi,
    title: "Fleet Management & Telemetry",
    body: "Real-time telemetry and monitoring across connected device fleets.",
    detail: "Connected fleet intelligence with real-time telemetry and operational visibility.",
  },
  {
    icon: Cpu,
    title: "Edge AI on Embedded Devices",
    body: "Intelligent models deployed directly on embedded and edge devices.",
    detail: "Intelligent systems that process data directly at the edge for faster, connected decision-making.",
  },
  {
    icon: Navigation,
    title: "Autonomous Drone Mission Planning",
    body: "Automated flight paths and coordination for drone operations.",
    detail: "Autonomous mission intelligence for planning, coordinating and monitoring drone operations.",
  },
  {
    icon: BarChart2,
    title: "Real-Time Sensor Data Pipelines",
    body: "Real-time data infrastructure connecting sensors and intelligent systems.",
    detail: "Real-time data infrastructure connecting sensors, devices and intelligent systems.",
  },
];

export function IoTDroneSection() {
  const [showSolutions, setShowSolutions] = useState(false);

  return (
    <Section background="white" id="iot-drone">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* ── LEFT: Visual (below text on mobile, left column on desktop) ── */}
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <div className="relative w-full max-w-[600px]">
              {/* Corner brackets */}
              <div className="pointer-events-none absolute top-0 left-0 z-10 h-8 w-8 border-t border-l border-olive/40" aria-hidden="true" />
              <div className="pointer-events-none absolute top-0 right-0 z-10 h-8 w-8 border-t border-r border-olive/40" aria-hidden="true" />
              <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-8 w-8 border-b border-l border-olive/40" aria-hidden="true" />
              <div className="pointer-events-none absolute right-0 bottom-0 z-10 h-8 w-8 border-r border-b border-olive/40" aria-hidden="true" />

              <Image
                src="/images/iot-drone.png"
                alt="IoT drone mapping and monitoring system"
                width={800}
                height={600}
                sizes="(min-width: 1024px) 600px, 92vw"
                className="h-auto w-full object-contain"
                priority={false}
              />
            </div>
          </div>

          {/* ── RIGHT: Text content (first on mobile, right column on desktop) ── */}
          <div className="order-1 max-w-[560px] lg:order-2 lg:ml-auto">

            <h2 className="font-dot text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.9] text-black">
              IOT &<br />DRONE TECH
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <div className="mt-9 space-y-2 font-sans text-[15px] leading-7 text-text-secondary">
              <p className="text-black">
                Connected hardware platforms and autonomous aerial systems.
              </p>
              <p>
                We build IoT and drone solutions that collect real-time data,
                provide actionable insights, and help businesses operate safer,
                smarter, and more efficiently.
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
              className="mt-8 inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[322px]"
            >
              <span>EXPLORE IOT & DRONE SOLUTIONS</span>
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

        </div>
      </Container>
    </Section>
  );
}
