import { Container } from "@/components/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactValueProps, ContactInfoStrip } from "@/components/ContactExtras";

export function CTASection() {

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-white py-10 md:py-16 engineering-bg">
      {/* Dotted globe — desktop only */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/dotted-globe.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-60px] top-1/2 -translate-y-1/2 hidden h-[580px] w-[580px] lg:block"
      />

      <Container>
        {/* ── Main two-column grid ── */}
        <div className="relative grid grid-cols-1 items-center gap-16 md:grid-cols-2 md:gap-20">

          {/* LEFT: Text + value points */}
          <div className="relative z-10 max-w-[520px]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
              LET&apos;S BUILD WHAT&apos;S NEXT
            </p>

            <h2 className="mt-5 font-dot text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.88] text-black">
              READY TO
              <br />
              <span className="text-olive">TRANSFORM</span>
              <br />
              YOUR INDUSTRY?
            </h2>

            <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

            <p className="mt-9 max-w-[480px] font-sans text-[15px] leading-7 text-text-secondary">
              Partner with Raptor Technologies to solve complex challenges, unlock
              new opportunities, and drive real impact.{" "}
              <span className="text-black">
                Let&apos;s create intelligent solutions—together.
              </span>
            </p>

            {/* Value points */}
            <div className="mt-14">
              <ContactValueProps />
            </div>
          </div>

          {/* RIGHT: Form card */}
          <div className="relative z-10">
            <ContactForm />
          </div>
        </div>

        {/* ── Bottom contact strip ── */}
        <div className="mt-16">
          <ContactInfoStrip />
        </div>
      </Container>
    </section>
  );
}
