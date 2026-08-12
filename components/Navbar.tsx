"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BrainCircuit,
  CircuitBoard,
  Cloud,
  Code2,
  Compass,
  Database,
  Factory,
  Gauge,
  HeartPulse,
  Layers,
  Menu,
  Monitor,
  Bot,
  Navigation as NavigationIcon,
  Leaf,
  Rocket,
  ScanSearch,
  Search,
  ShieldCheck,
  ShoppingCart,
  Wifi,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useContactModal } from "@/context/contact-modal";
import { NavDropdown, type NavDropdownCard, type NavDropdownLink } from "@/components/NavDropdown";

type MegaMenu = {
  links?: NavDropdownLink[];
  cards: NavDropdownCard[];
};

const MEGA_MENUS: Record<string, MegaMenu> = {
  "/industries": {
    links: [
      { icon: ScanSearch, label: "Agriculture", description: "Precision farming enabled by sensors, AI, and real-time data.", href: "/industries#agriculture" },
      { icon: ShoppingCart, label: "Retail", description: "Data-driven operations for modern retail at any scale.", href: "/industries#retail" },
      { icon: Monitor, label: "Education", description: "Adaptive learning systems and institutional intelligence.", href: "/industries#education" },
      { icon: HeartPulse, label: "Healthcare", description: "Clinical intelligence and operational automation for health systems.", href: "/industries#healthcare" },
      { icon: Factory, label: "Food & Beverages", description: "Supply chain intelligence and quality assurance systems.", href: "/industries#food-beverages" },
      { icon: Wifi, label: "IoT & Drone Tech", description: "Connected hardware platforms and autonomous aerial systems.", href: "/industries#iot-drone" },
    ],
    cards: [
      { icon: Leaf, label: "AGRICULTURE", body: "IoT soil monitoring, drone crop analytics, yield prediction, and automated irrigation." },
      { icon: NavigationIcon, label: "IOT & DRONE TECH", body: "Fleet telemetry, edge AI, autonomous drone missions, and real-time sensor pipelines." },
    ],
  },
  "/capabilities": {
    links: [
      { icon: BrainCircuit, label: "AI Systems", description: "Machine learning, vision & decision systems.", href: "/capabilities#ai-systems" },
      { icon: Bot, label: "AI Automation & Agents", description: "Intelligent automation that thinks, learns, and acts.", href: "/capabilities#ai-automation-agents" },
      { icon: Database, label: "Data Infrastructure", description: "Scalable data systems, built for real-time intelligence.", href: "/capabilities#data-infrastructure" },
      { icon: CircuitBoard, label: "IoT & Edge Systems", description: "Connected devices, sensors and intelligence at the edge.", href: "/capabilities#iot-edge-systems" },
      { icon: BarChart3, label: "Analytics & Intelligence", description: "Turn operational data into actionable intelligence.", href: "/capabilities#analytics-intelligence" },
      { icon: Cloud, label: "Cloud & System Infrastructure", description: "Resilient infrastructure built to scale anywhere.", href: "/capabilities#cloud-infrastructure" },
    ],
    cards: [
      { icon: Bot, label: "AI AUTOMATION & AGENTS", body: "Intelligent automation that thinks, learns, and acts." },
      { icon: Cloud, label: "CLOUD & SYSTEM INFRASTRUCTURE", body: "Resilient infrastructure built to scale anywhere." },
    ],
  },
  "/process": {
    links: [
      { icon: Search, label: "Discover", description: "Business goals analysis", href: "/process" },
      { icon: Compass, label: "Design", description: "Solution architecture", href: "/process" },
      { icon: Code2, label: "Develop", description: "Agile development", href: "/process" },
      { icon: Rocket, label: "Deploy", description: "Deployment & setup", href: "/process" },
      { icon: Gauge, label: "Optimize", description: "Performance monitoring", href: "/process" },
    ],
    cards: [
      { icon: Compass, label: "01–02 · STRATEGY", body: "Discover business goals, then design the solution architecture." },
      { icon: Rocket, label: "03–05 · EXECUTION", body: "Develop, deploy, and continuously optimize what we build." },
    ],
  },
  "/about": {
    links: [
      { icon: Layers, label: "Industries We Serve", description: "Every vertical we build for.", href: "/industries" },
      { icon: ShieldCheck, label: "Our Capabilities", description: "AI, automation, data, IoT, analytics, and cloud.", href: "/capabilities" },
      { icon: Compass, label: "How We Work", description: "Our 5-step delivery process.", href: "/process" },
    ],
    cards: [
      { icon: Layers, label: "SYSTEMS", body: "Architectures built to scale as your business grows." },
      { icon: BrainCircuit, label: "INTELLIGENCE", body: "AI and automation woven into every solution." },
      { icon: Rocket, label: "EXECUTION", body: "Shipped, measured, and iterated until it works." },
    ],
  },
};

const NAV_ITEMS = [
  { label: "INDUSTRIES", href: "/industries" },
  { label: "CAPABILITIES", href: "/capabilities" },
  { label: "PROCESS", href: "/process" },
  { label: "ABOUT US", href: "/about" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { open: openModal } = useContactModal();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-grey-divider bg-white">
      {/* ── Main bar ───────────────────────────────────────────────────── */}
      {/*
        Three-column grid keeps the nav perfectly centred regardless of
        logo width vs. CTA width.
        Left col (1fr)  → Logo
        Centre col (auto) → Desktop nav links
        Right col (1fr)  → CTA + mobile toggle
      */}
      <div className="mx-auto grid h-[70px] w-full max-w-[1200px] grid-cols-[1fr_auto_1fr] items-stretch px-6">
        {/* Left — Logo + Wordmark */}
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Raptor Technologies — home" className="flex items-center gap-3">
            <Logo />
            <div className="flex flex-col leading-none" style={{ fontFamily: "Helvetica, Arial, sans-serif" }}>
              <span className="text-[22px] font-bold tracking-[0.18em] text-black uppercase">
                RAPTOR
              </span>
              <span className="text-[12px] font-normal tracking-[0.22em] text-black uppercase mt-[3px]">
                &#8212;&nbsp;TECHNOLOGIES&nbsp;&#8212;
              </span>
            </div>
          </Link>
        </div>

        {/* Centre — Desktop navigation */}
        <nav
          className="hidden items-stretch lg:flex"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(({ label, href }) => {
            const isActive = pathname === href;
            const menu = MEGA_MENUS[href];
            return (
              <div key={href} className="group relative flex h-[70px] items-stretch">
                <Link
                  href={href}
                  className={[
                    /* layout */
                    "relative flex h-[70px] items-center px-4",
                    /* type */
                    "font-sans text-[11px] font-medium tracking-[0.13em] uppercase",
                    /* underline pseudo-element */
                    "after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-olive",
                    "after:transition-opacity after:duration-200",
                    /* state */
                    "transition-colors duration-200",
                    isActive
                      ? "text-black after:opacity-100"
                      : "text-black hover:text-olive after:opacity-0",
                  ].join(" ")}
                >
                  {label}
                </Link>
                {menu && <NavDropdown links={menu.links} cards={menu.cards} />}
              </div>
            );
          })}
        </nav>

        {/* Right — CTA + mobile trigger */}
        <div className="flex items-center justify-end gap-3">
          {/* Desktop CTA — hidden on mobile */}
          <button
            type="button"
            onClick={openModal}
            className="hidden h-9 items-center justify-center border border-olive bg-olive px-5 font-sans text-[11px] font-medium tracking-[0.1em] text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive lg:inline-flex"
          >
            CONTACT SALES
          </button>

          {/* Mobile toggle — hidden on desktop */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-9 w-9 items-center justify-center text-black transition-colors duration-200 hover:text-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive lg:hidden"
          >
            {open ? (
              <X size={18} strokeWidth={1.5} />
            ) : (
              <Menu size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ─────────────────────────────────────────────── */}
      {/*
        Always rendered in the DOM so the max-h + opacity transition works.
        Content is invisible and non-interactive when closed.
      */}
      <div
        id="mobile-nav"
        className={[
          "overflow-hidden border-t border-grey-divider bg-white lg:hidden",
          "transition-all duration-200 ease-in-out",
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav
          className="mx-auto max-w-[1200px] px-6 py-1"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={[
                  "flex items-center justify-between border-b border-grey-divider py-[14px]",
                  "font-sans text-[11px] font-medium tracking-[0.13em] uppercase",
                  "transition-colors duration-200",
                  isActive ? "text-olive" : "text-black hover:text-olive",
                ].join(" ")}
              >
                <span>{label}</span>
                {/* Active indicator — small olive dash */}
                {isActive && (
                  <span
                    className="h-px w-4 flex-shrink-0 bg-olive"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}

          {/* Mobile CTA */}
          <div className="pb-5 pt-4">
            <button
              type="button"
              onClick={() => { setOpen(false); openModal(); }}
              className="inline-flex h-10 items-center border border-olive bg-olive px-5 font-sans text-[11px] font-medium tracking-[0.1em] text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
            >
              CONTACT SALES
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
