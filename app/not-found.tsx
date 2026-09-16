import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { TechnicalBackground } from "@/components/TechnicalBackground";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

const QUICK_LINKS = [
  { label: "Industries", href: "/industries" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Process", href: "/process" },
  { label: "About Us", href: "/about" },
] as const;

export default function NotFound() {
  return (
    <TechnicalBackground as="section" className="overflow-hidden bg-white">
      <Container>
        <div className="flex min-h-[calc(100svh-70px)] flex-col items-center justify-center py-20 text-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.28em] text-olive uppercase">
            ERROR &bull; 404
          </p>

          <h1 className="mt-5 font-dot text-[clamp(4rem,14vw,9rem)] leading-[0.88] text-black">
            PAGE NOT FOUND
          </h1>

          <p className="mt-8 max-w-[480px] font-sans text-[15px] leading-7 text-text-secondary">
            The page you&apos;re looking for doesn&apos;t exist or may have
            been moved. Head back home, or jump to one of the pages below.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/"
              className="inline-flex h-[42px] items-center justify-between gap-4 border border-olive bg-olive px-6 font-sans text-[11px] font-medium tracking-[0.18em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark"
            >
              <span>BACK TO HOMEPAGE</span>
              <span className="text-lg leading-none" aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <nav aria-label="Quick links" className="mt-14">
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-[11px] font-medium tracking-[0.12em] text-black uppercase transition-colors hover:text-olive-dark"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </TechnicalBackground>
  );
}
