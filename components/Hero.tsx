import { Container } from "@/components/Container";
import { TechnicalBackground } from "@/components/TechnicalBackground";
import { StartProjectButton } from "@/components/StartProjectButton";

export function Hero() {
  return (
    <TechnicalBackground as="section" className="overflow-hidden bg-white">
      <div
        className="absolute top-7 left-6 hidden h-7 w-7 border-t border-l border-grey-divider xl:block"
        aria-hidden="true"
      />
      <div
        className="absolute top-7 right-6 hidden h-7 w-7 border-t border-r border-grey-divider xl:block"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-7 left-6 hidden h-7 w-7 border-b border-l border-grey-divider xl:block"
        aria-hidden="true"
      />
      <div
        className="absolute right-6 bottom-7 hidden h-7 w-7 border-r border-b border-grey-divider xl:block"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 xl:block"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 600 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 42 148 H 148 L 318 388 H 598"
            stroke="rgba(107,125,60,0.20)"
            strokeWidth="0.9"
          />
          <rect
            x="306"
            y="376"
            width="24"
            height="24"
            stroke="rgba(107,125,60,0.26)"
            strokeWidth="0.85"
          />
          <rect
            x="314"
            y="384"
            width="8"
            height="8"
            fill="rgba(107,125,60,0.62)"
          />
          <line
            x1="578"
            y1="260"
            x2="595"
            y2="260"
            stroke="rgba(107,125,60,0.60)"
            strokeWidth="0.8"
          />
          <line
            x1="586"
            y1="300"
            x2="595"
            y2="300"
            stroke="rgba(107,125,60,0.32)"
            strokeWidth="0.8"
          />
          <line
            x1="586"
            y1="340"
            x2="595"
            y2="340"
            stroke="rgba(107,125,60,0.32)"
            strokeWidth="0.8"
          />
          <line
            x1="578"
            y1="380"
            x2="595"
            y2="380"
            stroke="rgba(107,125,60,0.60)"
            strokeWidth="0.8"
          />
          <line
            x1="586"
            y1="420"
            x2="595"
            y2="420"
            stroke="rgba(107,125,60,0.32)"
            strokeWidth="0.8"
          />
          <line
            x1="586"
            y1="460"
            x2="595"
            y2="460"
            stroke="rgba(107,125,60,0.32)"
            strokeWidth="0.8"
          />
          <line
            x1="578"
            y1="500"
            x2="595"
            y2="500"
            stroke="rgba(107,125,60,0.60)"
            strokeWidth="0.8"
          />
        </svg>

        <div className="absolute top-16 left-10">
          <p className="font-sans text-[8px] font-medium tracking-[0.22em] text-olive/75 uppercase">
            SYS_01
          </p>
          <p className="font-sans text-[8px] font-medium tracking-[0.22em] text-olive/75 uppercase">
            DATA FLOW
          </p>
          <div className="mt-2 h-px w-5 bg-olive/50" />
        </div>

        <div className="absolute right-10 bottom-16 flex flex-col items-end">
          <div className="mb-2 flex items-end gap-[3px]">
            <div className="h-2.5 w-[5px] bg-olive/50" />
            <div className="h-[18px] w-[5px] bg-olive/60" />
            <div className="h-[26px] w-[5px] bg-olive/70" />
          </div>
          <p className="font-sans text-[8px] font-medium tracking-[0.22em] text-olive-dark/75 uppercase">
            RT_2024
          </p>
        </div>
      </div>

      <Container>
        <div className="animate-hero-in grid min-h-[calc(100svh-70px)] grid-cols-1 items-center py-20 md:py-28">
          <div className="max-w-[620px]">
            <div className="relative mb-8 inline-flex px-5 py-3">
              <span
                className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-black/45"
                aria-hidden="true"
              />
              <span
                className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-black/45"
                aria-hidden="true"
              />
              <span
                className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-black/45"
                aria-hidden="true"
              />
              <span
                className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-black/45"
                aria-hidden="true"
              />
              <p className="font-sans text-[11px] font-medium tracking-[0.28em] text-olive-dark uppercase">
                SYSTEMS &bull; INTELLIGENCE &bull; EXECUTION
              </p>
            </div>

            <h1 className="font-dot text-[clamp(3rem,9vw,6.75rem)] leading-[0.88] text-black">
              PRECISION.
              <br />
              SYSTEMS.
              <br />
              SCALE.
            </h1>

            <p className="mt-8 max-w-[560px] font-sans text-[17px] leading-[1.7] tracking-[0.01em] text-black md:text-[18px]">
              Raptor Technology builds intelligent systems designed to perform
              across industries.
            </p>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:gap-6">
              <StartProjectButton className="inline-flex h-[42px] w-full items-center justify-between border border-olive bg-olive px-6 font-sans text-[11px] font-medium tracking-[0.18em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[224px]">
                <span>START A PROJECT</span>
                <span className="text-lg leading-none" aria-hidden="true">
                  &rarr;
                </span>
              </StartProjectButton>
              <a
                href="#capabilities"
                className="inline-flex h-[42px] w-full items-center justify-between border border-black/55 bg-white px-6 font-sans text-[11px] font-medium tracking-[0.18em] whitespace-nowrap text-black uppercase transition-colors duration-200 hover:border-olive hover:text-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark sm:w-[224px]"
              >
                <span>EXPLORE SOLUTIONS</span>
                <span className="text-lg leading-none" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </TechnicalBackground>
  );
}
