import type { LucideIcon } from "lucide-react";
import Link from "next/link";

export type NavDropdownLink = {
  icon: LucideIcon;
  label: string;
  description: string;
  href: string;
};

export type NavDropdownCard = {
  icon: LucideIcon;
  label: string;
  body: string;
};

type NavDropdownProps = {
  links?: NavDropdownLink[];
  cards: NavDropdownCard[];
};

export function NavDropdown({ links, cards }: NavDropdownProps) {
  return (
    <div className="invisible absolute top-full left-1/2 z-40 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
      <div className="engineering-bg flex gap-8 border border-grey-divider p-6 shadow-[0_16px_48px_rgba(0,0,0,0.12)]">
        {links && links.length > 0 && (
          <div className="w-[260px] flex-shrink-0 space-y-1">
            {links.map(({ icon: Icon, label, description, href }) => (
              <Link
                key={label}
                href={href}
                className="flex items-start gap-3 rounded-md px-2 py-2.5 transition-colors hover:bg-grey-light"
              >
                <Icon
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-olive-dark"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-sans text-[12px] font-semibold tracking-[0.08em] text-black uppercase">
                    {label}
                  </span>
                  <span className="mt-0.5 block font-sans text-[12px] leading-5 text-text-secondary">
                    {description}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}

        <div
          className={`grid gap-4 ${cards.length >= 3 ? "grid-cols-3" : "grid-cols-2"}`}
        >
          {cards.map(({ icon: Icon, label, body }) => (
            <div
              key={label}
              className="w-[168px] border border-grey-divider bg-white px-4 py-4 shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
            >
              <Icon
                className="h-5 w-5 text-olive-dark"
                strokeWidth={1.35}
                aria-hidden="true"
              />
              <p className="mt-3 font-sans text-[11px] font-semibold tracking-[0.1em] text-black uppercase">
                {label}
              </p>
              <p className="mt-2 font-sans text-[11.5px] leading-5 text-text-secondary">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
