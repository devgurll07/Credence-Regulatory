import Image from "next/image";
import Link from "next/link";
import { clients } from "../data/clients";

const MIN_ITEMS = 8;

// Repeats the list so each row is always wider than the screen, even with few clients.
const fill = (list) => {
  const times = Math.max(1, Math.ceil(MIN_ITEMS / list.length));
  return Array.from({ length: times }).flatMap(() => list);
};

const fade = "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

function Logo({ c }) {
  const initial = c.name.trim().charAt(0).toUpperCase();
  const hasLogo = c.logo && c.logo.startsWith("/");

  return (
    <div className="group mx-2 flex h-20 shrink-0 items-center gap-3 rounded-2xl bg-white px-4 shadow-[0_10px_26px_-18px_rgba(11,20,48,0.5)] ring-1 ring-[#0b1a3e]/10 transition duration-300 hover:-translate-y-1 hover:ring-[#b98d4c]/70 sm:mx-3 sm:h-24 sm:px-6">
      {hasLogo ? (
        <span
          className={`relative block h-10 shrink-0 sm:h-12 ${
            c.wide ? "w-36 sm:w-52" : "w-24 sm:w-32"
          } ${c.dark ? "rounded-lg bg-[#0b1430]" : ""}`}
        >
          <Image
            src={c.logo}
            alt={`${c.name} logo`}
            fill
            sizes="(min-width: 640px) 208px, 144px"
            className={`object-contain ${c.dark ? "p-1.5" : ""}`}
          />
        </span>
      ) : (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b1430] text-lg font-bold text-[#e3c48d] sm:h-12 sm:w-12">
          {initial}
        </span>
      )}
      <span className="min-w-0">
        <span className="block whitespace-nowrap text-sm font-semibold text-ink sm:text-base">{c.name}</span>
        {c.tag && <span className="block whitespace-nowrap text-[11px] text-[#56607c] sm:text-xs">{c.tag}</span>}
      </span>
    </div>
  );
}
function Row({ items, duration, reverse = false }) {
  return (
    <div className="logo-row overflow-hidden py-5" style={{ maskImage: fade, WebkitMaskImage: fade }}>
      <div
        className={`flex w-max ${reverse ? "logo-scroll-reverse" : "logo-scroll"}`}
        style={{ animationDuration: duration }}
      >
        <div className="flex">
          {items.map((c, i) => (
            <Logo key={`a-${i}`} c={c} />
          ))}
        </div>
        {/* Second copy makes the loop seamless; hidden from screen readers */}
        <div className="flex" aria-hidden="true">
          {items.map((c, i) => (
            <Logo key={`b-${i}`} c={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ClientLogos() {
  if (!clients || clients.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="cr-title">Customers Who Trust Us</h2>
        <p className="mt-3 sm:text-lg">
          Businesses that rely on Credence Regulatory for their compliance and certification needs.
        </p>
      </div>

      <div className="relative mt-6 sm:mt-8">
        <Row items={fill(clients)} duration="40s" />
        <Row items={fill([...clients].reverse())} duration="52s" reverse />
      </div>

      <div className="relative mt-6 text-center">
        <Link
          href="/contact"
          className="cr-nav-btn cr-nav-line cr-btn-big"
        >
          Become our next success story
        </Link>
      </div>
    </section>
  );
}
