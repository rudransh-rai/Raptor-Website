"use client";

import { useState } from "react";
import Image from "next/image";
import { BarChart3, ChevronDown, ClipboardCheck, Monitor, Users } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StartProjectButton } from "@/components/StartProjectButton";

const educationFeatures = [
  {
    icon: Users,
    title: "Personalized Learning Pathways",
    body: "Adaptive learning experiences personalized to each student.",
    detail: "Adaptive learning systems that personalize educational experiences around individual student needs.",
  },
  {
    icon: BarChart3,
    title: "Student Performance Analytics",
    body: "Data-driven visibility into student progress and performance.",
    detail: "Data-driven student intelligence that helps institutions understand performance, progress and engagement.",
  },
  {
    icon: ClipboardCheck,
    title: "Automated Assessment Systems",
    body: "Automated evaluation systems with instant, actionable feedback.",
    detail: "Intelligent assessment systems that automate evaluation and surface meaningful learning insights.",
  },
  {
    icon: Monitor,
    title: "Campus Operations AI",
    body: "AI-driven automation across institutional operations.",
    detail: "AI-driven operational intelligence for more connected and efficient educational institutions.",
  },
];

export function EducationSection() {
  const [showSolutions, setShowSolutions] = useState(false);

  return (
    <Section background="white" id="education">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-16 lg:gap-20">
          <div className="order-2 flex justify-center md:order-1 md:justify-start">
            <div className="relative w-full max-w-[680px] md:-translate-x-8 lg:max-w-[780px] lg:-translate-x-14">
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
                src="/images/education.png"
                alt="Education learning platform dashboard"
                width={1536}
                height={1024}
                sizes="(min-width: 1280px) 780px, (min-width: 768px) 680px, 94vw"
                className="h-auto w-full max-w-[680px] object-contain lg:max-w-[780px]"
                priority={false}
              />
            </div>
          </div>

          <div className="order-1 max-w-[560px] md:order-2 md:ml-auto">

            <h2 className="font-dot text-[clamp(3rem,6vw,5.15rem)] leading-[0.9] text-black">
              EDUCATION
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <p className="mt-9 max-w-[540px] font-sans text-[15px] leading-7 text-text-secondary md:text-base md:leading-8">
              Adaptive learning systems and institutional intelligence.
            </p>

            <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {educationFeatures.map((feature) => {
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
              className="mt-8 inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[300px]"
            >
              <span>EXPLORE EDUCATION SOLUTIONS</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${showSolutions ? "rotate-180" : ""}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            {showSolutions && (
              <div className="animate-hero-in mt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {educationFeatures.map((feature) => (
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
