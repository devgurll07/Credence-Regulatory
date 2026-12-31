"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Globe, Mail, Phone } from "lucide-react";
import { services } from "../data/services";
import { menuTabs, groupsFor } from "../data/catalog";
import AuthButtons from "./AuthButtons";
import "./navbar.css";

const tabs = [
  ...menuTabs.map((t) => ({ label: t.label, groups: groupsFor(t.key) })),
  {
    label: "Global Services",
    groups: [
      {
        title: "Credence Global Services",
        items: services.map((s) => ({ href: `/services/${s.slug}`, title: s.title })),
      },
    ],
  },
  {
    label: "More",
    groups: [
      {
        title: "Company",
        items: [
          { href: "/about", title: "About Us" },
          { href: "/countries", title: "Countries" },
          { href: "/blog", title: "Blog" },
          { href: "/contact", title: "Contact" },
        ],
      },
      ...groupsFor("more"),
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="cr-nav-top hidden text-xs font-medium md:block">
        <div className="mx-auto flex h-8 max-w-[84rem] items-center justify-between px-6">
          <p className="flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" /> Global Business Compliance Partner
          </p>
          <div className="flex gap-6">
            <a href="tel:+917042032325"><Phone className="h-3.5 w-3.5" aria-hidden="true" /> +91 7042032325</a>
            <a href="tel:+919211706854"><Phone className="h-3.5 w-3.5" aria-hidden="true" /> +91 9211706854</a>
            <a href="mailto:sales.credenceregulatory@gmail.com">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" /> sales.credenceregulatory@gmail.com
            </a>
          </div>
        </div>
      </div>

      <header className="cr-nav sticky top-0 z-40">
        <nav className="cr-nav-row mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" onClick={close} className="shrink-0">
            <Image src="/logo-nav.png" alt="Credence Regulatory" width={592} height={180} sizes="180px" priority className="h-auto w-[150px] lg:w-[168px]" />
          </Link>

          {/* Desktop mega menu */}
          <ul className="hidden items-center gap-4 xl:flex 2xl:gap-6">
            {tabs.map((tab) => (
              <li key={tab.label} className="cr-nav-item group">
                <button className="cr-nav-link" aria-haspopup="true">
                  {tab.label} <ChevronDown aria-hidden="true" />
                </button>

                <div className="invisible absolute left-0 right-0 top-full border-t border-[#8b3bea]/30 bg-white opacity-0 shadow-xl transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="mx-auto max-w-7xl px-6 py-8">
                    <div
                      className="grid gap-8"
                      style={{ gridTemplateColumns: `repeat(${Math.min(tab.groups.length, 4)}, minmax(0, 1fr))` }}
                    >
                      {tab.groups.map((g) => (
                        <div key={g.title}>
                          <p className="cr-nav-title border-b pb-2 text-xs font-bold uppercase tracking-widest">
                            {g.title}
                          </p>
                          <ul
                            className={`mt-3 gap-x-8 ${
                              tab.groups.length === 1 ? "grid grid-cols-3" : "space-y-1"
                            }`}
                          >
                            {g.items.map((it) => (
                              <li key={it.href}>
                                <Link href={it.href} className="cr-nav-sub block rounded py-1.5 text-[15px] text-gray-700">
                                  {it.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between rounded-lg bg-[#f4f0ff] px-5 py-3 text-sm">
                      <span className="text-gray-600">Not sure which service you need?</span>
                      <Link href="/contact" className="font-semibold text-[#6a2cc4] hover:underline">Talk to an expert →</Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 xl:flex">
            <AuthButtons />
            <Link href="/contact" className="cr-nav-btn cr-nav-solid">
              Talk to an Expert <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <button className="py-3 text-2xl xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? "✕" : "☰"}
          </button>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="relative max-h-[80vh] overflow-y-auto border-t bg-white px-6 pb-6 pt-2 xl:hidden">
            {tabs.map((tab) => (
              <details key={tab.label} className="border-b py-3">
                <summary className="cursor-pointer font-semibold">{tab.label}</summary>
                <div className="mt-3 space-y-4 pl-2">
                  {tab.groups.map((g) => (
                    <div key={g.title}>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#6a2cc4]">{g.title}</p>
                      <ul className="mt-2 space-y-2">
                        {g.items.map((it) => (
                          <li key={it.href}>
                            <Link href={it.href} onClick={close} className="block text-sm text-gray-700">{it.title}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
            <div className="pt-4">
              <AuthButtons variant="mobile" onNavigate={close} />
            </div>
            <Link href="/contact" onClick={close} className="cr-nav-btn cr-nav-solid mt-4 w-full">
              Talk to an Expert
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
