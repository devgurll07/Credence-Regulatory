import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceDirectory from "../../components/ServiceDirectory";
import { services } from "../../data/services";
import { catalogServices, menuTabs } from "../../data/catalog";
import { imageFor } from "../../data/serviceImages";
import "../../components/home.css";
import "../../components/service.css";

export const metadata = {
  title: "Services | Credence Regulatory",
  description: "End-to-end solutions for your global business needs.",
};

// Only what the list needs is sent to the browser, not the full page content of every service
const slim = ({ slug, title, short, group }) => ({ slug, title, short, group });

const categories = [
  { key: "global", label: "Global Services", cards: services.map((s) => ({ ...slim(s), image: imageFor(s) })) },
  ...[...menuTabs, { key: "more", label: "Other Services" }].map(({ key, label }) => {
    const items = catalogServices.filter((s) => s.menu === key);
    const titles = [...new Set(items.map((s) => s.group))];
    return { key, label, groups: titles.map((title) => ({ title, items: items.filter((s) => s.group === title).map(slim) })) };
  }),
];

export default function ServicesPage() {
  return (
    <main className="cr-home cr-theme">
      <section className="cr-banner">
        <Image src="/images/light/services/services-hero.webp" alt="" width={1920} height={820} sizes="100vw" priority />
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 md:py-24 lg:py-32">
          <div className="max-w-md lg:max-w-xl">
            <h1>
              Complete Support for Doing Business <span>Across Borders</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed">End-to-end solutions for your global business needs.</p>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6 md:pb-28">
          <ServiceDirectory categories={categories} />
        </div>
      </div>

      <section className="cr-cta">
        <div className="mx-auto max-w-4xl px-4 pt-20 text-center sm:px-6 md:pt-28">
          <h2 className="cr-title">Not Sure Which Service You Need?</h2>
          <p className="mt-4 text-white/90 sm:text-lg">Tell us what you want to do and our team will guide you.</p>
          <Link href="/contact" className="cr-nav-btn cr-btn-brand cr-btn-big mt-8">
            Talk to an Expert <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
