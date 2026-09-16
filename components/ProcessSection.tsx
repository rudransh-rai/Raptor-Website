import { Award, Code2, Compass, Gauge, Rocket, Search } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { StartProjectButton } from "@/components/StartProjectButton";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "DISCOVER",
    bullets: [
      "Business goals analysis",
      "Process & system audit",
      "Requirements gathering",
    ],
  },
  {
    number: "02",
    icon: Compass,
    title: "DESIGN",
    bullets: [
      "Solution architecture",
      "Technology selection",
      "Roadmap planning",
    ],
  },
  {
    number: "03",
    icon: Code2,
    title: "DEVELOP",
    bullets: [
      "Agile development",
      "Quality assurance",
      "Continuous integration",
    ],
  },
  {
    number: "04",
    icon: Rocket,
    title: "DEPLOY",
    bullets: [
      "Deployment & setup",
      "Data migration",
      "User training",
    ],
  },
  {
    number: "05",
    icon: Gauge,
    title: "OPTIMIZE",
    bullets: [
      "Performance monitoring",
      "Ongoing support",
      "Continuous improvement",
    ],
  },
];

// Circle centres within the 960×320 SVG viewBox.
// x values are the centres of 5 equal 192px columns.
// y values produce a graceful ascending wave (low-high-low-high-mid).
const nodePositions = [
  { cx: 96,  cy: 245 },
  { cx: 288, cy: 150 },
  { cx: 480, cy: 210 },
  { cx: 672, cy: 115 },
  { cx: 864, cy: 175 },
] as const;

// Catmull-Rom → cubic-Bézier through all 5 centres for a smooth,
// corner-free wave. Control points derived analytically.
const curvePath =
  "M 96 245 C 160 229,224 156,288 150 C 352 160,416 216,480 210 C 544 194,608 121,672 115 C 736 125,800 165,864 175";

type ProcessSectionProps = {
  /** The dedicated /process page owns the page's single h1; on the
   *  homepage this section sits below the Hero's h1, so it stays h2. */
  headingLevel?: "h1" | "h2";
};

export function ProcessSection({ headingLevel = "h2" }: ProcessSectionProps) {
  const Heading = headingLevel;
  return (
    <Section background="grey-light">
      <Container>
        {/* ── Header ── */}
        <div className="max-w-[640px]">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
            OUR PROCESS
          </p>

          <Heading className="mt-5 font-dot text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.9] text-black">
            A PROVEN PROCESS.
            <br />
            <span className="text-olive">MEASURABLE RESULTS.</span>
          </Heading>

          <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

          <p className="mt-9 font-sans text-[15px] leading-7 text-text-secondary">
            We follow a proven, collaborative approach to deliver solutions that
            drive real impact.
          </p>
        </div>

        {/* ── Desktop: SVG wave flow ── */}
        <div className="mt-16 hidden lg:block lg:mt-20">
          <svg
            viewBox="0 0 960 450"
            fill="none"
            aria-hidden="true"
            className="w-full"
          >
            <defs>
              {/* Deep, soft shadow for a floating / premium appearance */}
              <filter
                id="proc-shadow"
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
              >
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="18"
                  floodColor="#000000"
                  floodOpacity="0.11"
                />
              </filter>

              {/* Subtle background dot grid */}
              <pattern
                id="proc-dots"
                x="0"
                y="0"
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="1.5"
                  cy="1.5"
                  r="1.5"
                  fill="#6B7D3C"
                  fillOpacity="0.10"
                />
              </pattern>
            </defs>

            {/* Dot-grid background */}
            <rect width="960" height="450" fill="url(#proc-dots)" />

            {/* Dashed curved connecting path */}
            <path
              d={curvePath}
              stroke="#6B7D3C"
              strokeOpacity="0.30"
              strokeWidth="1.5"
              strokeDasharray="4 18"
              strokeLinecap="round"
            />

            {/* One node per step: outer halo + shadow circle + icon + text below */}
            {steps.map((step, i) => {
              const { cx, cy } = nodePositions[i];
              const Icon = step.icon;
              return (
                <g key={step.number}>
                  {/* Very faint outer ring for depth */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={72}
                    fill="none"
                    stroke="#6B7D3C"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                  />

                  {/* Main white circle with soft floating shadow */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={65}
                    fill="white"
                    stroke="#E8E8E8"
                    strokeWidth="1"
                    filter="url(#proc-shadow)"
                  />

                  {/* Lucide icon centered inside the circle */}
                  <foreignObject x={cx - 34} y={cy - 34} width="68" height="68">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                        height: "100%",
                        color: "#4F5A2A",
                      }}
                    >
                      <Icon width={32} height={32} strokeWidth={1.25} />
                    </div>
                  </foreignObject>

                  {/* Title + bullets anchored directly below each circle */}
                  <foreignObject x={cx - 88} y={cy + 72} width="176" height="130">
                    <div style={{ fontFamily: "Helvetica Neue, Helvetica, Arial, sans-serif" }}>
                      <p
                        style={{
                          fontSize: "12px",
                          fontWeight: "700",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          color: "#111111",
                          textAlign: "center",
                          marginBottom: "11px",
                        }}
                      >
                        {step.title}
                      </p>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {step.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "7px",
                              fontSize: "13px",
                              lineHeight: "1.6",
                              color: "#787878",
                              marginBottom: "5px",
                            }}
                          >
                            <span
                              style={{
                                display: "inline-block",
                                marginTop: "6px",
                                width: "4px",
                                height: "4px",
                                borderRadius: "50%",
                                backgroundColor: "rgba(107,125,60,0.65)",
                                flexShrink: 0,
                              }}
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>

        {/* ── Mobile / tablet: vertical timeline ── */}
        <div className="mt-12 flex flex-col lg:hidden">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === steps.length - 1;
            return (
              <div key={step.number} className="flex gap-5">
                {/* Icon circle + vertical connector */}
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-olive/30 bg-white shadow-[0_1px_6px_rgba(0,0,0,0.07)]">
                    <Icon
                      className="h-5 w-5 text-olive-dark"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>
                  {!isLast && (
                    <div
                      className="my-1 min-h-[40px] w-px flex-1 bg-olive/20"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* Step text */}
                <div className="pb-8 pt-2">
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-[9px] font-bold tracking-[0.14em] text-olive-dark uppercase">
                      {step.number}
                    </span>
                    <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
                      {step.title}
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 font-sans text-[13px] leading-5 text-text-secondary"
                      >
                        <span
                          className="mt-[5px] h-1 w-1 flex-shrink-0 rounded-full bg-olive/60"
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Trust strip ── */}
        <div className="mt-14 flex flex-col items-start gap-6 border border-grey-divider bg-white px-6 py-6 shadow-[0_1px_6px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-olive/30 text-olive-dark">
              <Award className="h-5 w-5" strokeWidth={1.35} aria-hidden="true" />
            </div>
            <p className="max-w-[460px] font-sans text-[14px] leading-6 text-text-secondary">
              Our process is built on{" "}
              <span className="font-semibold text-black">
                transparency, collaboration,
              </span>{" "}
              and long-term success.
            </p>
          </div>

          <StartProjectButton className="inline-flex h-[42px] flex-shrink-0 items-center justify-between gap-4 border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark">
            <span>LET&apos;S WORK TOGETHER</span>
            <span className="text-base leading-none" aria-hidden="true">→</span>
          </StartProjectButton>
        </div>
      </Container>
    </Section>
  );
}
