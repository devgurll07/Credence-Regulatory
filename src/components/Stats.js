import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, FileCheck2 } from "lucide-react";
import { allServices } from "../data/allServices";

const DOMAINS = [
  {
    id: "lmpc-wpc",
    image: "/images/light/home/lmpc-wpc.webp",
    alt: "Shipping carton with a barcode label beside a wireless router",
    title: "LMPC WPC",
    tag: "Import & Telecom",
    timeline: "15–20 Working Days",
    authority: "Legal Metrology / DoT",
    docs: ["IEC Certificate", "Product Manual", "Authorization Letter"],
    description:
      "Mandatory pre-import packaging registration and wireless equipment type approval for smooth customs clearance.",
  },
  {
    id: "ipr-export-import",
    image: "/images/light/home/ipr-export-import.webp",
    alt: "Trademark shield, shipping containers and a globe",
    title: "IPR Export Import",
    tag: "Global IP & Trade",
    timeline: "7–15 Working Days",
    authority: "IP India / DGFT / WIPO",
    docs: ["Brand Mark / Logo", "MSME / Startup Cert", "User Affidavit"],
    description:
      "End-to-end trademark & IP protection, international filings, and DGFT export-import licensing support.",
  },
  {
    id: "environmental-compliances",
    image: "/images/light/home/environmental.webp",
    alt: "Recycling arrows, batteries and leaves",
    title: "Environmental Compliances",
    tag: "Sustainability & EPR",
    timeline: "20–30 Working Days",
    authority: "CPCB / SPCB",
    docs: ["GST & CIN", "Product BOM Details", "Recycler Agreement"],
    description:
      "Extended Producer Responsibility (E-Waste, Plastic, Battery) registration and statutory compliance filings.",
  },
  {
    id: "legal-licenses",
    image: "/images/light/home/legal-licences.webp",
    alt: "Scales of justice, a certificate and a gavel",
    title: "Legal Licenses & Certification",
    tag: "Statutory Approvals",
    timeline: "25–35 Working Days",
    authority: "BIS / FSSAI / DPIIT",
    docs: ["Lab Test Reports", "Unit / Layout Details", "Quality Records"],
    description:
      "Core business licenses, product certifications, and statutory registrations for growing enterprises.",
  },
  {
    id: "global-services",
    image: "/images/light/home/global-services.webp",
    alt: "Globe linked to city towers by golden routes",
    title: "Global Services",
    tag: "Cross-Border Setup",
    timeline: "10–18 Working Days",
    authority: "MEA / Apostille / Embassies",
    docs: ["KYC & Incorporation", "MOA / AOA Drafts", "Attestation / PoA"],
    description:
      "International entity setup, apostille, embassy attestation, and global expansion structuring.",
  },
  {
    id: "global-compliances",
    image: "/images/light/home/global-compliance.webp",
    alt: "Compliance shield with a filing calendar and a checklist",
    title: "Global Compliances",
    tag: "Ongoing Advisory",
    timeline: "24hr Desk Setup",
    authority: "FEMA / RBI / Cross-Border",
    docs: ["Filing Calendar", "Regulatory Ledger", "Audit Checklist"],
    description:
      "Continuous cross-border regulatory governance, filings, and dedicated compliance advisory.",
  },
];

// To pin a card to an exact service page, write that service's slug here
// (the part after /services/ in its address). Empty = it is found by the keywords below.
const SLUGS = {
  "lmpc-wpc": "",
  "ipr-export-import": "",
  "environmental-compliances": "",
  "legal-licenses": "",
  "global-services": "",
  "global-compliances": "",
};

const KEYS = {
  "lmpc-wpc": ["lmpc", "wpc"],
  "ipr-export-import": ["import", "trademark"],
  "environmental-compliances": ["epr", "e-waste", "environment"],
  "legal-licenses": ["licen", "legal, ca"],
  "global-services": ["global business setup", "apostille"],
  "global-compliances": ["global compliance"],
};

// Finds the real service page for a card; falls back to /services if nothing matches.
function hrefFor(id) {
  if (id === "legal-licenses") return "/services/fssai-license"; // the keywords would open the call centre page
  const pinned = SLUGS[id];
  if (pinned && allServices.some((s) => s.slug === pinned)) return `/services/${pinned}`;
  for (const k of KEYS[id] || []) {
    const s = allServices.find((x) => `${x.slug} ${x.title}`.toLowerCase().includes(k));
    if (s) return `/services/${s.slug}`;
  }
  return "/services";
}

const DOMAIN_LIST = DOMAINS.map((d) => ({ ...d, href: hrefFor(d.id) }));

const IMPACT_STATS = [
  {
    value: "8,580",
    label: "Clients Served",
    sub: "Building Compliance Across Sectors",
  },
  {
    value: "3,532",
    label: "Legal Cases",
    sub: "Enabling Growth With Clarity",
  },
  {
    value: "4,548",
    label: "IT Projects",
    sub: "Creating Global Opportunities",
  },
];

const TRUST_METRICS = [
  { value: "500+", label: "Licences Processed" },
  { value: "8+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24hr", label: "Response Time" },
];

export default function Stats() {
  return (
    <section className="bg-[#f3f5fa] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="cr-title">Our Journey So Far</h2>
          <p className="mt-3 sm:text-lg">Building Compliance. Enabling Growth. Creating Global Opportunities.</p>
        </div>

        <div className="cr-numbers cr-panel mt-10 md:mt-12">
          <dl className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {IMPACT_STATS.map((s) => (
              <div key={s.label} className="flex flex-col px-6 py-8 text-center md:py-11">
                <dt className="order-2 mt-3 font-semibold text-white">{s.label}</dt>
                <dd className="cr-number order-1 text-5xl lg:text-6xl">{s.value}</dd>
                <dd className="order-3 mt-1 text-sm text-white/90">{s.sub}</dd>
              </div>
            ))}
          </dl>
          <dl className="grid grid-cols-2 gap-y-5 border-t border-white/10 bg-white/10 px-4 py-6 sm:grid-cols-4">
            {TRUST_METRICS.map((m) => (
              <div key={m.label} className="flex flex-col text-center">
                <dt className="order-2 mt-0.5 text-sm">{m.label}</dt>
                <dd className="order-1 text-2xl font-semibold text-white">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto mt-16 max-w-3xl text-center md:mt-24">
          <h2 className="cr-title">Trusted Compliance &amp; Technology Partner</h2>
          <p className="mt-3 sm:text-lg">Your Growth. Our Commitment.</p>
        </div>

        {/* The whole card is one link to the service page */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DOMAIN_LIST.map((d) => (
            <Link key={d.id} href={d.href} className="cr-card">
              <div className="cr-card-img aspect-[27/13]">
                <Image src={d.image} alt={d.alt} width={1080} height={520} sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" />
              </div>
              <h3 className="cr-card-name">{d.title}</h3>

              <div className="flex flex-1 flex-col px-6 pb-6 pt-1.5">
                <span className="text-sm font-semibold text-gold">{d.tag}</span>
                <span className="mt-2 leading-relaxed">{d.description}</span>

                <span className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-navy/10 pt-4 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                    <Clock className="h-4 w-4 text-gold" aria-hidden="true" /> {d.timeline}
                  </span>
                  <span>{d.authority}</span>
                </span>

                <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <FileCheck2 className="h-4 w-4 text-gold" aria-hidden="true" /> Key documents required
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {d.docs.map((x) => (
                    <span key={x} className="rounded-md bg-cream px-2.5 py-1 text-[13px]">{x}</span>
                  ))}
                </span>

                <span className="mt-auto pt-6">
                  <span className="cr-nav-btn cr-nav-solid">
                    Explore Service <ArrowRight aria-hidden="true" />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
