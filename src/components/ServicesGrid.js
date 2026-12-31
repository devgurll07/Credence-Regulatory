import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "../data/services";

// One image per service, matched by the icon name in data/services.js
const IMAGES = {
  Globe: "business-setup",
  Copyright: "trademark",
  ShieldCheck: "compliance",
  Plane: "immigration",
  Scale: "legal-ca-cs",
  Building2: "offices",
  Factory: "manufacturing",
  Ship: "import-export",
  Home: "property",
  Handshake: "networking",
};

export default function ServicesGrid() {
  return (
    <section className="mx-auto max-w-[84rem] px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="cr-title">Our Comprehensive Services</h2>
        <p className="mt-3 sm:text-lg">End-to-end solutions for your global business needs</p>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="cr-card">
            <span className="cr-card-img block aspect-[3/2]">
              <Image
                src={`/images/scenes/home/${IMAGES[s.icon] || "business-setup"}.webp`}
                alt=""
                width={900}
                height={600}
                sizes="(min-width: 1024px) 260px, (min-width: 768px) 33vw, 50vw"
              />
            </span>
            <span className="flex flex-1 items-start justify-between gap-2 p-4">
              <span className="text-[15px] font-semibold leading-snug text-ink">{s.title}</span>
              <ArrowRight className="mt-0.5 hidden h-4 w-4 shrink-0 text-gold sm:block" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
