import Link from "next/link";
import {
  CalendarDays,
  HeartHandshake,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  TrendingUp,
  Zap,
} from "lucide-react";

const valuePts = [
  { icon: Zap,            title: "Tailored Solutions", body: "Built for your unique business needs." },
  { icon: HeartHandshake, title: "Trusted Partner",    body: "Reliable, secure, and future-ready." },
  { icon: TrendingUp,     title: "Measurable Impact",  body: "Real results that drive growth." },
  { icon: LifeBuoy,       title: "Ongoing Support",    body: "With you at every step." },
];

export function ContactValueProps() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8">
      {valuePts.map(({ icon: Icon, title, body }) => (
        <div key={title}>
          <div className="mb-3 flex items-center gap-3">
            <Icon
              className="h-5 w-5 flex-shrink-0 text-olive-dark"
              strokeWidth={1.35}
              aria-hidden="true"
            />
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] text-black uppercase">
              {title}
            </h3>
          </div>
          <p className="font-sans text-[13px] leading-6 text-text-secondary">
            {body}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ContactInfoStrip() {
  return (
    <div className="bg-grey-light px-6 py-5 sm:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <a
          href="tel:+918766273146"
          className="flex items-center gap-3 font-sans text-[13px] text-text-secondary transition-colors hover:text-black"
        >
          <Phone className="h-4 w-4 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
          <span>+91 87662 73146</span>
        </a>

        <a
          href="https://wa.me/919311819271"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 font-sans text-[13px] text-text-secondary transition-colors hover:text-black"
        >
          <MessageCircle className="h-4 w-4 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
          <span>+91 93118 19271 (WhatsApp only)</span>
        </a>

        <a
          href="mailto:sales@raptortechnologies.tech"
          className="flex items-center gap-3 font-sans text-[13px] text-text-secondary transition-colors hover:text-black"
        >
          <Mail className="h-4 w-4 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
          <span>sales@raptortechnologies.tech</span>
        </a>

        <div className="flex items-center gap-3 font-sans text-[13px] text-text-secondary">
          <MapPin className="h-4 w-4 flex-shrink-0 text-olive-dark" strokeWidth={1.5} aria-hidden="true" />
          <span>Available Worldwide</span>
        </div>

        <Link
          href="/#contact"
          className="inline-flex h-[40px] items-center gap-3 border border-olive bg-olive px-5 font-sans text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap text-white uppercase transition-colors duration-200 hover:border-olive-dark hover:bg-olive-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-dark"
        >
          <CalendarDays className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>BOOK A MEETING</span>
        </Link>
      </div>
    </div>
  );
}
