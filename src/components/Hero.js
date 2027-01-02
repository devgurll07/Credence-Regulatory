import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { allServices } from "../data/allServices";
import HeroGlobe from "./HeroGlobe";
import "./hero.css";

// Finds the real service page by keyword; falls back to /services.
const serviceLink = (keyword) => {
  const s = allServices.find((x) => x.title.toLowerCase().includes(keyword));
  return s ? `/services/${s.slug}` : "/services";
};

function Icon({ children, className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const GlobeIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </Icon>
);
const ShieldIcon = (p) => (
  <Icon {...p}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);
const UsersIcon = (p) => (
  <Icon {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Icon>
);
const BriefcaseIcon = (p) => (
  <Icon {...p}>
    <rect width="20" height="14" x="2" y="7" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </Icon>
);
const CopyrightIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9.354a4 4 0 1 0 0 5.292" />
  </Icon>
);
const ShipIcon = (p) => (
  <Icon {...p}>
    <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
    <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
    <path d="M12 10v4" />
    <path d="M12 2v3" />
  </Icon>
);

const trust = [
  { icon: ShieldIcon, text: "End-to-end business support" },
  { icon: GlobeIcon, text: "Cross-border expertise" },
  { icon: UsersIcon, text: "One dedicated team" },
];

const bar = [
  { icon: BriefcaseIcon, label: "Business Setup", href: serviceLink("business setup") },
  { icon: CopyrightIcon, label: "Trademark & IPR", href: serviceLink("trademark") },
  { icon: ShieldIcon, label: "Global Compliance", href: serviceLink("compliance") },
  { icon: UsersIcon, label: "Immigration", href: serviceLink("immigration") },
  { icon: ShipIcon, label: "Import & Export", href: serviceLink("import") },
];

// Splits text into words; each word slides in from the left with a small delay.
function Words({ text, start = 0, className = "" }) {
  return text.split(" ").map((w, i) => (
    <Fragment key={`${start}-${i}`}>
      <span
        className={`word-in inline-block ${className}`}
        style={{ animationDelay: `${(start + i) * 0.12}s` }}
      >
        {w}
      </span>{" "}
    </Fragment>
  ));
}

const companies = [
  {
    name: "Deenis Law Chamber",
    about: "Legal services and documentation",
    href: "https://www.deenislawchamber.com/",
  },
  {
    name: "JDN Corporate Tech India LLP",
    about: "Licences, certifications and web services",
    href: "https://www.jdntechindia.com/",
  },
];

const Arrow = () => (
  <span className="cr-hero-arrow" aria-hidden="true">
    <Icon><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
    <Icon><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
  </span>
);

export default function Hero() {
  return (
    <section className="cr-hero">
      <div className="cr-hero-stage">
        <div className="cr-hero-night" />
        <HeroGlobe />
        <div className="cr-hero-shade" />

        <div className="mx-auto grid w-full max-w-[1500px] flex-1 content-center gap-x-6 px-5 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pt-0 xl:px-12">
          {/* Badge, heading, paragraph */}
          <div className="cr-hero-fade lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="cr-hero-eyebrow flex items-center gap-3 text-xs font-medium leading-snug text-[#6a2cc4] sm:text-sm">
              Your global business, compliance &amp; regulatory partner
            </p>

            <h1 className="mt-5 text-balance font-[family-name:var(--font-playfair)] text-[clamp(1.9rem,10.4vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0b1430] sm:text-6xl lg:text-[clamp(2.6rem,min(4.5vw,8svh),4.9rem)]">
              <Words text="Navigate" start={0} />
              <br />
              <Words text="Global" start={1} className="cr-hero-ink cr-hero-ink-1" />
              <Words text="Business" start={2} className="cr-hero-ink cr-hero-ink-2" />
              <br />
              <Words text="With Confidence." start={3} />
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-[34rem] text-base leading-relaxed text-[#33405f] sm:text-lg"
              style={{ animationDelay: "0.7s" }}
            >
              From <b className="font-semibold text-[#0b1430]">company setup</b> and international IP protection to{" "}
              <b className="font-semibold text-[#0b1430]">regulatory compliance</b> and cross-border expansion, we help you
              move forward with clarity.
            </p>
          </div>

          {/* Globe: between the paragraph and the buttons on mobile, on the right on desktop */}
          <div className="-my-3 flex justify-center lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-my-32 lg:self-center">
            <div data-globe-slot className="cr-hero-slot w-full max-w-[400px] sm:max-w-[520px] lg:w-[min(112%,88svh)] lg:max-w-none lg:shrink-0">
              <Image
                src="/images/light/globe.webp"
                alt="Globe with international business routes"
                width={1000}
                height={1000}
                priority
                sizes="(min-width: 1024px) 50vw, 90vw"
                className="cr-hero-poster"
              />
            </div>
          </div>

          {/* Buttons and trust row */}
          <div className="cr-hero-fade lg:col-start-1 lg:row-start-2 lg:self-start">
            <div
              className="animate-fade-up mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-[clamp(1.25rem,3.4svh,2rem)]"
              style={{ animationDelay: "0.9s" }}
            >
              <Link href="/contact" className="cr-hero-cta cr-hero-primary">
                <span className="cr-hero-sweep" aria-hidden="true" />
                Talk to an Expert <Arrow />
              </Link>
              <Link href="/services" className="cr-hero-cta cr-hero-secondary">
                Explore Our Services <Arrow />
              </Link>
            </div>

            <ul
              className="animate-fade-up mt-7 grid gap-3 sm:flex sm:flex-wrap sm:gap-x-5 lg:mt-[clamp(1rem,3svh,1.75rem)] xl:gap-x-7"
              style={{ animationDelay: "1.1s" }}
            >
              {trust.map((t) => (
                <li key={t.text} className="flex items-center gap-2.5 text-sm text-[#33405f]">
                  <t.icon className="h-5 w-5 shrink-0 text-[#6a2cc4]" />
                  {t.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Services bar. The space on the right is for the floating call and WhatsApp buttons. */}
        <div className="cr-hero-fade mx-auto w-full max-w-[1500px] px-5 pb-8 pt-9 sm:px-8 lg:pb-6 lg:pr-[17rem] lg:pt-4 xl:pl-12">
          <nav
            aria-label="Main services"
            className="cr-hero-services grid grid-cols-2 gap-x-4 border-t border-[#0b1430]/15 pt-3 sm:grid-cols-3 lg:flex lg:justify-between lg:gap-x-3"
          >
            {bar.map((b) => (
              <Link
                key={b.label}
                href={b.href}
                className="flex min-h-11 items-center gap-2.5 text-sm font-medium text-[#0b1430]"
              >
                <b.icon className="h-5 w-5 shrink-0" />
                {b.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Shown over the globe once it has moved to the centre. On phones it is a normal block under the hero. */}
        <div className="cr-hero-end">
          <h2 className="cr-hero-step text-balance font-[family-name:var(--font-playfair)] text-[2rem] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-5xl lg:text-[clamp(2.2rem,min(4vw,7svh),3.9rem)]">
            Global compliance, <span className="text-[#cbbaff]">simplified.</span>
            <br />
            Business, <span className="text-[#cbbaff]">without borders.</span>
          </h2>
          <p className="cr-hero-step mx-auto mt-4 max-w-[38rem] text-base leading-relaxed text-white sm:text-lg">
            Company setup, trademarks, licences, attestation and international trade, all through one team.
          </p>

          <div className="cr-hero-step mt-8 lg:mt-[clamp(1.5rem,5svh,3rem)]">
            <p className="text-sm font-medium text-[#cbbaff]">Our subsidiary companies</p>
            <svg className="cr-hero-link" viewBox="0 0 720 56" fill="none" aria-hidden="true">
              <path d="M150 50C270 2 450 2 570 50" pathLength="1" />
              <circle cx="150" cy="50" r="4" />
              <circle cx="570" cy="50" r="4" />
            </svg>
            <ul className="cr-hero-companies">
              {companies.map((c) => (
                <li key={c.href}>
                  <a href={c.href} target="_blank" rel="noopener noreferrer">
                    <span className="cr-hero-company">{c.name}</span>
                    <span className="mt-1.5 block text-sm text-white/90">{c.about}</span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#cbbaff]">
                      Visit website
                      <Icon className="cr-hero-out h-4 w-4"><path d="M7 17 17 7M9 7h8v8" /></Icon>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
