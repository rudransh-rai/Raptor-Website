import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const title = "Privacy Policy";
const description =
  "How Raptor Technologies collects, uses, and protects information submitted through this website.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title, description, url: "/privacy-policy" },
  twitter: { title, description },
};

const LAST_UPDATED = "16 September 2026";

export default function PrivacyPolicyPage() {
  return (
    <Section background="white">
      <Container>
        <div className="max-w-[720px]">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
            LEGAL
          </p>
          <h1 className="mt-5 font-dot text-[clamp(2.4rem,5vw,4rem)] leading-[0.9] text-black">
            PRIVACY POLICY
          </h1>
          <p className="mt-4 font-sans text-[13px] text-text-secondary">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

          <div className="mt-10 space-y-10 font-sans text-[15px] leading-7 text-text-secondary">
            <p>
              This Privacy Policy explains how Raptor Technologies
              (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) handles
              information collected through this website
              (raptortechnologies.tech). It applies only to this website, not
              to any other services we may offer.
            </p>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Information We Collect
              </h2>
              <p className="mt-3">
                We collect information you voluntarily submit through our
                contact form, including your name, work email, company name,
                phone number, industry, project budget range, and any message
                you provide. We do not collect this information through any
                other means on this site, and we do not currently use
                cookies, analytics, or advertising trackers.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                How We Use It
              </h2>
              <p className="mt-3">
                Information submitted through the contact form is used solely
                to respond to your inquiry and to evaluate a potential
                engagement. It is sent directly to our sales team via our
                email delivery provider and is not sold, rented, or shared
                with third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Data Retention
              </h2>
              <p className="mt-3">
                We retain inquiry details for as long as reasonably necessary
                to respond to your request and maintain business records. If
                you would like your information removed, contact us using the
                details below.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Third-Party Services
              </h2>
              <p className="mt-3">
                Contact form submissions are processed through Resend, our
                transactional email provider, solely to deliver your message
                to our team. Should we introduce analytics, advertising, or
                additional third-party tools in the future, this policy will
                be updated accordingly and, where required, a cookie consent
                mechanism will be added.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Your Rights
              </h2>
              <p className="mt-3">
                Depending on your jurisdiction, you may have rights to access,
                correct, or request deletion of the information you&apos;ve
                submitted to us. To exercise any of these rights, contact us
                using the details below.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Contact
              </h2>
              <p className="mt-3">
                Questions about this policy can be sent to{" "}
                <a
                  href="mailto:sales@raptortechnologies.tech"
                  className="text-olive-dark underline underline-offset-4"
                >
                  sales@raptortechnologies.tech
                </a>
                .
              </p>
            </section>

            <p className="border-l-2 border-olive/40 bg-grey-light px-5 py-4 text-[13px] leading-6">
              This policy is a general-purpose template and is not a
              substitute for legal advice. Review it with qualified legal
              counsel to confirm it meets the requirements of the
              jurisdictions in which you operate before relying on it.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
