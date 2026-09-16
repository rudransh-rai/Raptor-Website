"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, Bot, BrainCircuit, ChevronDown, Cloud, CircuitBoard, Database } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const CAPABILITIES = [
  {
    number: "01",
    slug: "ai-systems",
    icon: BrainCircuit,
    name: "AI Systems",
    description: "Machine learning, vision & intelligent decision systems.",
    hero: "Machine learning, computer vision, NLP, and intelligent decision systems engineered for real-world operations.",
    content: [
      { title: "Machine Learning Pipelines", body: "Design and deployment of production-ready ML pipelines that transform operational data into predictive intelligence." },
      { title: "Computer Vision", body: "Vision systems for image and video understanding, automated inspection, classification, detection, and quality monitoring." },
      { title: "Natural Language Processing", body: "Intelligent systems capable of understanding, processing, and extracting insights from human language." },
      { title: "Intelligent Decision Engines", body: "Decision layers that combine models, business logic, and operational data to support faster and more consistent decisions." },
    ],
    statement: "From raw data to intelligent decisions — AI engineered for production environments.",
  },
  {
    number: "02",
    slug: "ai-automation-agents",
    icon: Bot,
    name: "AI Automation & Agents",
    description: "Intelligent automation that thinks, learns, and acts.",
    hero: "Intelligent automation systems that connect workflows, AI models, and autonomous agents to execute operations at scale.",
    content: [
      { title: "Workflow Automation", body: "Automate repetitive and complex operational workflows while maintaining visibility and control." },
      { title: "RPA Integration", body: "Integrate robotic process automation into existing business processes to reduce manual intervention." },
      { title: "Event-Driven Orchestration", body: "Coordinate workflows that respond automatically to real-time events and system triggers." },
      { title: "Process Mining & RPA", body: "Analyze real operational processes to uncover inefficiencies, then apply RPA where it delivers the most impact." },
      { title: "Agentic Workflow Orchestration", body: "AI-driven agents that coordinate tasks, interact with systems, and execute multi-step workflows." },
      { title: "LLM-Powered Enterprise Tools", body: "Deploy language-model-powered systems for knowledge processing, operational assistance, and enterprise workflows." },
      { title: "Autonomous Operations Monitoring", body: "Monitor operational environments and trigger intelligent actions based on events, conditions, and system states." },
    ],
    statement: "Automation that doesn't just execute tasks — it understands workflows, responds to events, and acts.",
  },
  {
    number: "03",
    slug: "data-infrastructure",
    icon: Database,
    name: "Data Infrastructure",
    description: "Scalable data systems built for real-time intelligence.",
    hero: "Scalable data systems that transform fragmented information into reliable, real-time intelligence.",
    content: [
      { title: "Data Pipelines", body: "Build scalable ingestion and transformation pipelines that move data reliably across systems." },
      { title: "Data Lakes", body: "Centralize large and diverse datasets to support analytics, machine learning, and operational intelligence." },
      { title: "Real-Time Data Streams", body: "Process continuously generated data for applications that require immediate visibility and response." },
      { title: "Analytics Platforms", body: "Create the foundation required for dashboards, predictive models, anomaly detection, and intelligent decision systems." },
    ],
    statement: "One connected data layer — built to make information accessible, reliable, and actionable.",
  },
  {
    number: "04",
    slug: "iot-edge-systems",
    icon: CircuitBoard,
    name: "IoT & Edge Systems",
    description: "Connected devices, sensors and intelligence at the edge.",
    hero: "Connected devices, sensors, and edge intelligence designed to capture, process, and act on information where it happens.",
    content: [
      { title: "Sensor Networks", body: "Connect physical environments through distributed sensors that continuously capture operational data." },
      { title: "Edge Processing", body: "Process data closer to the source to enable faster responses and reduce unnecessary data movement." },
      { title: "Device Management", body: "Manage connected devices, their data, connectivity, and operational states across distributed environments." },
      { title: "Real-Time Telemetry", body: "Capture and transmit device and fleet-level information through MQTT-based and real-time telemetry systems." },
      { title: "Edge AI", body: "Deploy intelligent models directly on embedded and edge devices for localized decision-making." },
      { title: "Drone & Autonomous Systems", body: "Support autonomous aerial systems through mission planning, telemetry, sensor pipelines, and edge intelligence." },
    ],
    statement: "Connect the physical world to intelligent systems — from sensor to decision.",
  },
  {
    number: "05",
    slug: "analytics-intelligence",
    icon: BarChart3,
    name: "Analytics & Intelligence",
    description: "Turn operational data into actionable intelligence.",
    hero: "Turn operational data into measurable insight, predictive intelligence, and actionable decisions.",
    content: [
      { title: "Business Intelligence", body: "Transform complex operational data into dashboards and intelligence that teams can use to understand performance." },
      { title: "Predictive Analytics", body: "Use historical and real-time data to identify patterns and anticipate future outcomes." },
      { title: "Anomaly Detection", body: "Identify unusual behavior, operational deviations, and emerging issues before they become larger problems." },
      { title: "Custom Reporting", body: "Build reporting systems around the metrics and operational requirements that matter to each organization." },
    ],
    statement: "From descriptive dashboards to predictive intelligence — make every operational signal useful.",
  },
  {
    number: "06",
    slug: "cloud-infrastructure",
    icon: Cloud,
    name: "Cloud & System Infrastructure",
    description: "Resilient infrastructure built to scale anywhere.",
    hero: "Resilient infrastructure designed to support intelligent systems across cloud, edge, on-premise, and hybrid environments.",
    content: [
      { title: "Cloud Architecture", body: "Design scalable environments capable of supporting AI, data, automation, and enterprise workloads." },
      { title: "Edge Infrastructure", body: "Extend computing capabilities closer to devices and operational environments where low-latency processing matters." },
      { title: "On-Premise Systems", body: "Support infrastructure requirements where data, applications, or operational constraints require local deployment." },
      { title: "Hybrid Architecture", body: "Connect cloud, edge, and on-premise environments into a unified technology ecosystem." },
    ],
    statement: "Infrastructure engineered around the intelligence layer — not isolated from it.",
  },
];

type CapabilitiesSectionProps = {
  /** The dedicated /capabilities page owns the page's single h1; on the
   *  homepage this section sits below the Hero's h1, so it stays h2. */
  headingLevel?: "h1" | "h2";
};

export function CapabilitiesSection({ headingLevel = "h2" }: CapabilitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const Heading = headingLevel;

  const isExpanded = activeIndex !== null;
  const expandedRef = useRef<HTMLDivElement>(null);

  // Deferred to a client-only effect (not a lazy initializer) so the server
  // and the first client render always agree on the collapsed grid — reading
  // location.hash during initial state would mismatch SSR output.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const matchIndex = CAPABILITIES.findIndex((cap) => cap.slug === hash);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from location.hash, a browser-only API unavailable during SSR; must run post-hydration.
    if (matchIndex !== -1) setActiveIndex(matchIndex);
  }, []);

  useEffect(() => {
    if (isExpanded) {
      expandedRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeIndex, isExpanded]);

  return (
    <Section background="white" id="capabilities">
      <Container>
        <div className="max-w-[640px]">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
            WHAT WE BUILD
          </p>
          <Heading className="mt-5 font-dot text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.9] text-black">
            CAPABILITIES
          </Heading>
          <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />
        </div>

        <div
          className={
            isExpanded
              ? "mt-12 flex flex-col gap-3"
              : "mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {CAPABILITIES.map((cap, index) => {
            const Icon = cap.icon;
            const isActive = index === activeIndex;

            // Collapsed sibling — slim row
            if (isExpanded && !isActive) {
              return (
                <button
                  key={cap.slug}
                  id={cap.slug}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="flex scroll-mt-[70px] items-center gap-3 border border-grey-divider bg-white px-5 py-3 text-left transition-colors duration-200 hover:border-olive/50"
                >
                  <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-olive-dark">
                    {cap.number}
                  </span>
                  <Icon className="h-5 w-5 flex-shrink-0 text-olive-dark" strokeWidth={1.35} aria-hidden="true" />
                  <h3 className="font-sans text-[12px] font-semibold tracking-[0.08em] text-black uppercase">
                    {cap.name}
                  </h3>
                </button>
              );
            }

            // Expanded card — full detail, opens in place
            if (isExpanded && isActive) {
              return (
                <div
                  key={cap.slug}
                  id={cap.slug}
                  ref={expandedRef}
                  className="animate-hero-in scroll-mt-[70px] border border-olive bg-white p-8 shadow-[0_1px_8px_rgba(0,0,0,0.05)]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        className="h-7 w-7 flex-shrink-0 text-olive-dark"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-sans text-[10px] font-semibold tracking-[0.14em] text-olive-dark">
                          {cap.number}
                        </span>
                        <h3 className="font-dot text-[1.75rem] leading-tight text-black sm:text-[2.1rem]">
                          {cap.name}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown
                      className="h-5 w-5 flex-shrink-0 rotate-180 text-olive-dark transition-transform duration-200"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>

                  <p className="mt-5 max-w-[640px] font-sans text-[14px] leading-6 text-text-secondary">
                    {cap.hero}
                  </p>

                  {/* Content items — brochure-style bordered box with olive left accent */}
                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {cap.content.map((item) => (
                      <div
                        key={item.title}
                        className="border border-grey-divider border-l-2 border-l-olive bg-white px-5 py-4"
                      >
                        <h4 className="font-sans text-[12px] font-semibold tracking-[0.1em] text-black uppercase">
                          {item.title}
                        </h4>
                        <p className="mt-2 font-sans text-[12.5px] leading-5 text-text-secondary">
                          {item.body}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Closing statement */}
                  <div className="mt-8 border-t border-grey-divider pt-6">
                    <p className="max-w-[640px] font-sans text-[15px] leading-7 text-black">
                      {cap.statement}
                    </p>
                  </div>
                </div>
              );
            }

            // Default state — normal compact card
            return (
              <button
                key={cap.slug}
                id={cap.slug}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="flex scroll-mt-[70px] flex-col items-start gap-3 border border-grey-divider bg-white px-5 py-6 text-left transition-colors duration-200 hover:border-olive/50"
              >
                <span className="font-sans text-[11px] font-semibold tracking-[0.14em] text-olive-dark">
                  {cap.number}
                </span>
                <Icon className="h-6 w-6 text-olive-dark" strokeWidth={1.35} aria-hidden="true" />
                <h3 className="font-sans text-[13px] font-semibold tracking-[0.08em] text-black uppercase">
                  {cap.name}
                </h3>
                <p className="font-sans text-[12.5px] leading-5 text-text-secondary">
                  {cap.description}
                </p>
              </button>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
