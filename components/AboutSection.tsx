import Link from "next/link";
import { BrainCircuit, Layers, Rocket } from "lucide-react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const pillars = [
  {
    icon: Layers,
    title: "SYSTEMS",
    body: "We design end-to-end architectures, not one-off scripts — built to scale as your business grows.",
  },
  {
    icon: BrainCircuit,
    title: "INTELLIGENCE",
    body: "AI and automation are woven into every solution, turning raw data into decisions you can act on.",
  },
  {
    icon: Rocket,
    title: "EXECUTION",
    body: "Ideas are only as good as their delivery. We ship, measure, and iterate until it works in production.",
  },
];

const links = [
  { label: "INDUSTRIES WE SERVE", href: "/industries" },
  { label: "OUR CAPABILITIES", href: "/capabilities" },
  { label: "HOW WE WORK", href: "/process" },
];

export function AboutSection() {
  return (
    <>
      <Section background="white">
        <Container>
          <div className="max-w-[640px]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
              WHO WE ARE
            </p>

            <h1 className="mt-5 font-dot text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.88] text-black">
              BUILT FOR
              <br />
              <span className="text-olive">PRECISION AT SCALE.</span>
            </h1>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <p className="mt-9 font-sans text-[15px] leading-7 text-text-secondary">
              Raptor Technologies builds intelligent systems designed to
              perform across industries. We partner with businesses to solve
              complex operational challenges — combining software
              engineering, AI automation, and hands-on support into solutions
              that hold up under real-world pressure.
            </p>
          </div>

          {/* Pillars */}
          <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon
                  className="h-6 w-6 flex-shrink-0 text-olive-dark"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-sans text-[12px] font-semibold tracking-[0.16em] text-black uppercase">
                  {title}
                </h3>
                <p className="mt-2 font-sans text-[13px] leading-6 text-text-secondary">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section background="grey-light">
        <Container>
          <div className="max-w-[640px]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
              OUR APPROACH
            </p>
            <h2 className="mt-5 font-dot text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.95] text-black">
              WE BUILD ALONGSIDE YOU,
              <br />
              NOT JUST FOR YOU.
            </h2>
            <p className="mt-8 font-sans text-[15px] leading-7 text-text-secondary">
              Every engagement starts with understanding how your business
              actually operates — then designing systems that fit, rather
              than forcing a one-size-fits-all product. That&apos;s why our work
              spans agriculture, retail, education, healthcare, food &amp;
              beverages, and IoT — each with its own constraints, and each
              solved on its own terms.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex h-[42px] items-center justify-between gap-4 border border-grey-divider bg-white px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-black uppercase transition-colors duration-200 hover:border-olive hover:text-olive-dark"
              >
                <span>{label}</span>
                <span className="text-base leading-none" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
