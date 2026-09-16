import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";

const EXPLORE_LINKS = [
  { label: "Industries", href: "/industries" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Process", href: "/process" },
  { label: "About Us", href: "/about" },
] as const;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-grey-divider bg-white">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + description */}
          <div className="max-w-[340px]">
            <Link
              href="/"
              aria-label="Raptor Technologies — home"
              className="flex items-center gap-3"
            >
              <Logo />
              <div
                className="flex flex-col leading-none"
                style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
              >
                <span className="text-[18px] font-bold tracking-[0.18em] text-black uppercase">
                  RAPTOR
                </span>
                <span className="text-[10px] font-normal tracking-[0.22em] text-black uppercase mt-[2px]">
                  &#8212;&nbsp;TECHNOLOGIES&nbsp;&#8212;
                </span>
              </div>
            </Link>
            <p className="mt-5 font-sans text-[13px] leading-6 text-text-secondary">
              Raptor Technologies builds intelligent systems designed to
              perform across industries — combining AI, automation, and data
              infrastructure into solutions that hold up under real-world
              pressure.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-sans text-[13px] text-text-secondary transition-colors hover:text-olive-dark"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
              Contact
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="tel:+918766273146"
                  className="flex items-center gap-2.5 font-sans text-[13px] text-text-secondary transition-colors hover:text-olive-dark"
                >
                  <Phone className="h-3.5 w-3.5 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
                  <span>+91 87662 73146</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919311819271"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-sans text-[13px] text-text-secondary transition-colors hover:text-olive-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:sales@raptortechnologies.tech"
                  className="flex items-center gap-2.5 font-sans text-[13px] text-text-secondary transition-colors hover:text-olive-dark"
                >
                  <Mail className="h-3.5 w-3.5 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
                  <span>sales@raptortechnologies.tech</span>
                </a>
              </li>
            </ul>
          </div>

          {/*
            Social links intentionally omitted — no verified profile URLs are
            configured yet. Add an array of { label, href, icon } here and
            render it in this column once real profile links are available;
            do not link to "#" or invented handles in the meantime.
          */}
        </div>

        <div className="flex flex-col gap-4 border-t border-grey-divider py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[12px] text-text-secondary">
            &copy; {year} Raptor Technologies. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-sans text-[12px] text-text-secondary transition-colors hover:text-olive-dark"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
