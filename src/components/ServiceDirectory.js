"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

function Row({ s }) {
  return (
    <li>
      <Link href={`/services/${s.slug}`} className="cr-svc-row">
        <span className="min-w-0">
          <span className="cr-svc-row-name">{s.title}</span>
          <span className="mt-0.5 block text-[15px] leading-snug">{s.short}</span>
        </span>
        <ArrowRight aria-hidden="true" />
      </Link>
    </li>
  );
}

// categories: [{ key, label, cards: [service] }] or [{ key, label, groups: [{ title, items: [service] }] }]
export default function ServiceDirectory({ categories }) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");

  const all = categories.flatMap((c) => c.cards || c.groups.flatMap((g) => g.items));
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = all.filter((s) => words.every((w) => `${s.title} ${s.short} ${s.group || ""}`.toLowerCase().includes(w)));
  const shown = categories.filter((c) => tab === "all" || c.key === tab);

  return (
    <div>
      <div className="cr-svc-tools">
        <label className="cr-svc-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Search services</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: FSSAI, trademark, GST" />
        </label>
        <div className="cr-svc-tabs no-scrollbar" role="group" aria-label="Service categories">
          {[{ key: "all", label: "All" }, ...categories].map((c) => (
            <button
              key={c.key}
              type="button"
              aria-pressed={!words.length && tab === c.key}
              onClick={() => {
                setTab(c.key);
                setQ("");
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {words.length > 0 ? (
        <section className="pt-10">
          <h2 className="text-xl font-[700] text-ink" role="status">
            {found.length === 0 ? "No service matches this search" : `${found.length} ${found.length === 1 ? "service" : "services"} found`}
          </h2>
          {found.length > 0 ? (
            <ul className="cr-svc-rows mt-4">{found.map((s) => <Row key={s.slug} s={s} />)}</ul>
          ) : (
            <p className="mt-3">
              Try a shorter word, or <Link href="/contact" className="font-semibold text-gold underline underline-offset-4">tell us what you need</Link>.
            </p>
          )}
        </section>
      ) : (
        shown.map((c) => (
          <section key={c.key} className="pt-14 md:pt-20">
            <h2 className="cr-title">{c.label}</h2>
            {c.cards ? (
              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-5 lg:gap-5">
                {c.cards.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="cr-card">
                    <span className="cr-card-img block aspect-[3/2]">
                      <Image src={s.image} alt="" width={900} height={600} sizes="(min-width: 1024px) 240px, 50vw" />
                    </span>
                    <span className="flex flex-1 flex-col p-4 sm:p-5 lg:p-4 xl:p-5">
                      <span className="text-[15px] font-bold leading-snug text-ink sm:text-base">{s.title}</span>
                      <span className="mt-2 hidden text-[15px] leading-normal sm:block">{s.short}</span>
                      <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-gold">
                        View details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              c.groups.map((g) => (
                <div key={g.title} className="cr-svc-group">
                  {c.groups.length > 1 && <h3>{g.title}</h3>}
                  <ul className="cr-svc-rows">{g.items.map((s) => <Row key={s.slug} s={s} />)}</ul>
                </div>
              ))
            )}
          </section>
        ))
      )}
    </div>
  );
}
