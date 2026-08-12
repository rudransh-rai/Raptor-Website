"use client";

import { useState } from "react";
import { BarChart2, ChevronDown, RefreshCw, Share2, ShoppingCart } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { RetailVisual } from "@/components/RetailVisual";
import { StartProjectButton } from "@/components/StartProjectButton";

const retailFeatures = [
  {
    icon: ShoppingCart,
    title: "Demand Forecasting & Inventory AI",
    body: "AI-driven demand forecasting and inventory intelligence for retail.",
    detail: "AI-powered demand intelligence that helps retailers anticipate demand and make smarter inventory decisions.",
  },
  {
    icon: BarChart2,
    title: "Customer Behavior Analytics",
    body: "Analytics that reveal how customers browse, shop, and decide.",
    detail: "Behavioral intelligence that reveals how customers interact, shop and make decisions.",
  },
  {
    icon: RefreshCw,
    title: "Automated Replenishment",
    body: "Automated inventory workflows that respond to real-time demand.",
    detail: "Automated inventory workflows that respond to demand and stock conditions in real time.",
  },
  {
    icon: Share2,
    title: "Omnichannel Integration",
    body: "Unified data and operations across every retail channel.",
    detail: "Connected retail systems that unify operations and customer experiences across every channel.",
  },
];

export function RetailSection() {
  const [showSolutions, setShowSolutions] = useState(false);

  return (
    <Section background="white" id="retail">
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-[560px]">

            <h2 className="font-dot text-[clamp(3rem,6vw,5.15rem)] leading-[0.9] text-black">
              RETAIL
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <div className="mt-9 space-y-2 font-sans text-[15px] leading-7 text-text-secondary">
              <p className="text-black">
                Data-driven operations for modern retail at any scale.
              </p>
              <p>
                We help retailers streamline operations, understand customer
                behavior, and make data-driven decisions in real time — across
                every store and channel.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {retailFeatures.map((feature) => {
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
              className="mt-8 inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[264px]"
            >
              <span>EXPLORE RETAIL SOLUTIONS</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${showSolutions ? "rotate-180" : ""}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

            {showSolutions && (
              <div className="animate-hero-in mt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {retailFeatures.map((feature) => (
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

          <div className="flex justify-center lg:justify-end">
            <RetailVisual />
          </div>
        </div>
      </Container>
    </Section>
  );
}
