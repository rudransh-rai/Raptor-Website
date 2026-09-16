import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const title = "Terms & Conditions";
const description =
  "The terms that govern use of the Raptor Technologies website.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title, description, url: "/terms" },
  twitter: { title, description },
};

const LAST_UPDATED = "16 September 2026";

export default function TermsPage() {
  return (
    <Section background="white">
      <Container>
        <div className="max-w-[720px]">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] text-olive uppercase">
            LEGAL
          </p>
          <h1 className="mt-5 font-dot text-[clamp(2.4rem,5vw,4rem)] leading-[0.9] text-black">
            TERMS &amp; CONDITIONS
          </h1>
          <p className="mt-4 font-sans text-[13px] text-text-secondary">
            Last updated: {LAST_UPDATED}
          </p>

          <div className="mt-9 h-px w-12 bg-olive" aria-hidden="true" />

          <div className="mt-10 space-y-10 font-sans text-[15px] leading-7 text-text-secondary">
            <p>
              These Terms &amp; Conditions govern your use of the Raptor
              Technologies website (raptortechnologies.tech). By using this
              website, you agree to these terms.
            </p>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Website Use
              </h2>
              <p className="mt-3">
                This website is provided to share information about Raptor
                Technologies&apos; capabilities and to let visitors request
                contact from our team. Content on this site is provided
                &quot;as is&quot; for general informational purposes and does
                not constitute a binding offer, quote, or contract for
                services.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Intellectual Property
              </h2>
              <p className="mt-3">
                All content on this website — including text, graphics, the
                Raptor Technologies name, and logo — is owned by Raptor
                Technologies unless otherwise noted, and may not be copied or
                reproduced without permission.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Submissions
              </h2>
              <p className="mt-3">
                Information you submit through our contact form is handled as
                described in our{" "}
                <a href="/privacy-policy" className="text-olive-dark underline underline-offset-4">
                  Privacy Policy
                </a>
                . Submitting an inquiry does not create a contractual
                relationship between you and Raptor Technologies; any actual
                engagement is governed by a separate, signed agreement.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Limitation of Liability
              </h2>
              <p className="mt-3">
                Raptor Technologies is not liable for any damages arising from
                use of, or inability to use, this website, to the fullest
                extent permitted by applicable law.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Changes to These Terms
              </h2>
              <p className="mt-3">
                We may update these terms from time to time. Continued use of
                the website after changes are posted constitutes acceptance
                of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="font-sans text-[13px] font-semibold tracking-[0.1em] text-black uppercase">
                Contact
              </h2>
              <p className="mt-3">
                Questions about these terms can be sent to{" "}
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
              This document is a general-purpose template and is not a
              substitute for legal advice. Review it with qualified legal
              counsel — including governing law and jurisdiction clauses
              specific to your business — before relying on it.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
