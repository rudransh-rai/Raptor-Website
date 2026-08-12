import Image from "next/image";

export function RetailVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] lg:mx-0 lg:ml-auto lg:max-w-[700px]">
      {/* ── Outer corner brackets ── */}
      <div
        className="pointer-events-none absolute top-0 left-0 z-10 h-7 w-7 border-t border-l border-olive/50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 right-0 z-10 h-7 w-7 border-t border-r border-olive/50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-7 w-7 border-b border-l border-olive/50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 z-10 h-7 w-7 border-r border-b border-olive/50"
        aria-hidden="true"
      />

      {/* ── Connection lines + tick marks ── */}
      <svg
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        viewBox="0 0 700 560"
        fill="none"
        aria-hidden="true"
      >
        {/* Sales Today → image */}
        <path
          d="M148 88 H188 V128"
          stroke="#D0D0D0"
          strokeWidth="0.85"
          strokeDasharray="3 2.5"
        />
        <circle
          cx="188"
          cy="88"
          r="2.5"
          fill="white"
          stroke="#C4C4C4"
          strokeWidth="0.9"
        />
        <circle cx="148" cy="88" r="1.5" fill="#C4C4C4" />

        {/* Inventory Status → image */}
        <path
          d="M474 76 H434 V116"
          stroke="#D0D0D0"
          strokeWidth="0.85"
          strokeDasharray="3 2.5"
        />
        <circle
          cx="434"
          cy="76"
          r="2.5"
          fill="white"
          stroke="#C4C4C4"
          strokeWidth="0.9"
        />
        <circle cx="474" cy="76" r="1.5" fill="#C4C4C4" />

        {/* Customer Satisfaction → image */}
        <path
          d="M152 462 H192 V422"
          stroke="#D0D0D0"
          strokeWidth="0.85"
          strokeDasharray="3 2.5"
        />
        <circle
          cx="192"
          cy="462"
          r="2.5"
          fill="white"
          stroke="#C4C4C4"
          strokeWidth="0.9"
        />
        <circle cx="152" cy="462" r="1.5" fill="#6B7D3C" />

        {/* Side tick marks */}
        <line
          x1="0"
          y1="160"
          x2="9"
          y2="160"
          stroke="#D8D8D8"
          strokeWidth="0.8"
        />
        <line
          x1="0"
          y1="240"
          x2="6"
          y2="240"
          stroke="#D8D8D8"
          strokeWidth="0.65"
        />
        <line
          x1="0"
          y1="320"
          x2="9"
          y2="320"
          stroke="#D8D8D8"
          strokeWidth="0.8"
        />
        <line
          x1="611"
          y1="180"
          x2="620"
          y2="180"
          stroke="#D8D8D8"
          strokeWidth="0.8"
        />
        <line
          x1="614"
          y1="260"
          x2="620"
          y2="260"
          stroke="#D8D8D8"
          strokeWidth="0.65"
        />
        <line
          x1="611"
          y1="340"
          x2="620"
          y2="340"
          stroke="#D8D8D8"
          strokeWidth="0.8"
        />
      </svg>

      {/* ── Store image — padded inward so cards have room ── */}
      <div className="px-4 py-12 sm:px-6 sm:py-14">
        <Image
          src="/images/retail-store.png"
          alt="Isometric retail store with real-time analytics overlay"
          width={1536}
          height={1024}
          sizes="(min-width: 1280px) 700px, (min-width: 1024px) 620px, 92vw"
          className="h-auto w-full object-contain"
          priority={false}
        />
      </div>

      {/* ── Card: Sales Today (top-left) ── */}
      <div className="absolute top-6 left-0 z-20 w-[128px] border border-grey-divider bg-white px-3 py-2.5 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:w-[140px]">
        <p className="font-sans text-[7px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
          Sales Today
        </p>
        <p className="mt-1.5 font-sans text-[18px] font-bold leading-none tracking-tight text-black sm:text-[20px]">
          $28,450
        </p>
        <p className="mt-1.5 font-sans text-[9px] font-semibold text-olive-dark">
          ↑ 12.4%
        </p>
      </div>

      {/* ── Card: Inventory Status (top-right) ── */}
      <div className="absolute top-4 right-0 z-20 w-[128px] border border-grey-divider bg-white px-3 py-2.5 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:w-[140px]">
        <p className="font-sans text-[7px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
          Inventory Status
        </p>
        <p className="mt-1.5 font-sans text-[18px] font-bold leading-none tracking-tight text-black sm:text-[20px]">
          94%
        </p>
        <p className="mt-1.5 font-sans text-[9px] font-semibold text-olive-dark">
          In Stock
        </p>
      </div>

      {/* ── Card: Customer Satisfaction (bottom-left) ── */}
      <div className="absolute bottom-6 left-0 z-20 w-[136px] border border-grey-divider bg-white px-3 py-2.5 shadow-[0_1px_6px_rgba(0,0,0,0.06)] sm:w-[150px]">
        <p className="font-sans text-[7px] font-semibold tracking-[0.16em] text-text-secondary uppercase">
          Customer Satisfaction
        </p>
        <p className="mt-1.5 font-sans text-[18px] font-bold leading-none tracking-tight text-black sm:text-[20px]">
          4.8{" "}
          <span className="text-[12px] font-medium text-text-secondary">
            / 5
          </span>
        </p>
        <p className="mt-1.5 font-sans text-[9px] font-semibold text-olive-dark">
          Excellent
        </p>
      </div>
    </div>
  );
}
