import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, MessageCircle, TriangleAlert } from "lucide-react";
import EnquiryForm from "../../../components/EnquiryForm";
import { services } from "../../../data/services";
import { allServices } from "../../../data/allServices";
import { serviceContent, whyUs } from "../../../data/serviceContent";
import { imageFor } from "../../../data/serviceImages";
import "../../../components/home.css";
import "../../../components/service.css";

export function generateStaticParams() {
  return allServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = allServices.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.title} | Credence Regulatory`, description: s.short };
}

// Shown on pages whose own procedure is not written yet
const ourProcess = [
  { title: "Free Consultation", text: "Tell us your requirement and the documents you already have." },
  { title: "Clear Plan", text: "We share the steps, documents and expected timeline." },
  { title: "We Execute", text: "Our team handles the filings and follow-ups." },
  { title: "Delivery and Support", text: "You receive the final documents and support afterwards." },
];

// Items can be a string or a { title, text } object
const norm = (arr = []) => arr.map((x) => (typeof x === "string" ? { title: x } : x));

const Paragraphs = ({ items }) => (
  <div className="cr-svc-text">{items.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
);

const Points = ({ items }) => (
  <dl className="cr-svc-points">
    {norm(items).map((it) => (
      <div key={it.title}>
        <dt>{it.title}</dt>
        {it.text && <dd>{it.text}</dd>}
      </div>
    ))}
  </dl>
);

const Marked = ({ items, icon: Icon, warn = false }) => (
  <ul className="cr-svc-marked" data-warn={warn || undefined}>
    {norm(items).map((it) => (
      <li key={it.title}>
        <Icon aria-hidden="true" />
        <span>
          <span className={it.text ? "block font-bold text-ink" : ""}>{it.title}</span>
          {it.text && <span className="mt-1 block">{it.text}</span>}
        </span>
      </li>
    ))}
  </ul>
);

const Steps = ({ items }) => (
  <ol className="cr-steps">
    {items.map((p, i) => (
      <li key={p.title} className="flex gap-5">
        <span className="cr-step-no">{i + 1}</span>
        <div className="pt-1.5">
          <h3 className="text-lg font-bold text-ink">{p.title}</h3>
          <p className="mt-1 leading-relaxed">{p.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

// The page content as a list, so the "On this page" links always match the sections
function sectionsOf(s) {
  const has = (a) => Array.isArray(a) && a.length > 0;
  const steps = s.procedure || s.process || [];
  const who = Array.isArray(s.whoUses) ? s.whoUses : s.whoNeedsIt ? [s.whoNeedsIt] : [];
  const overview = s.whatItIs || (s.overview ? [s.overview].flat() : []);

  return [
    has(overview) && { nav: "Overview", title: "Overview", body: <Paragraphs items={overview} /> },
    has(steps)
      ? { nav: "Procedure", title: "Procedure", body: <Steps items={steps} /> }
      : { nav: "How we work", title: "How We Work With You", body: <Steps items={ourProcess} /> },
    has(s.about) && { title: `About ${s.title}`, body: <Paragraphs items={s.about} /> },
    has(s.included) && { nav: "What is included", title: "What Is Included", body: <Points items={s.included} /> },
    ...(s.extra || []).map((x) => ({
      title: x.title,
      body: (
        <>
          {x.intro && <div className="mb-6"><Paragraphs items={[x.intro]} /></div>}
          <Points items={x.items} />
        </>
      ),
    })),
    has(who) && {
      nav: "Who it is for",
      title: "Who Uses This Service",
      body: who.length > 1 ? <Marked items={who} icon={Check} /> : <Paragraphs items={who} />,
    },
    has(s.popularDocs) && { title: "Popular Document Types We Handle", body: <Marked items={s.popularDocs} icon={Check} /> },
    { title: "Why Use Us for This Service", body: <Points items={s.whyUs || whyUs} /> },
    has(s.eligibility) && { nav: "Eligibility", title: "Eligibility", body: <Marked items={s.eligibility} icon={Check} /> },
    has(s.documents) && {
      nav: "Documents",
      title: "Documents Required",
      body: (
        <>
          <div className="cr-svc-panel">
            <Marked items={s.documents} icon={Check} />
            <p className="mt-6 text-[15px]">The exact list depends on your case. We confirm it after a short consultation.</p>
          </div>
          {has(s.documentTips) && (
            <>
              <h3 className="mt-9 text-lg font-bold text-ink">Tips for Your Documents</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-gold">
                {s.documentTips.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </>
          )}
        </>
      ),
    },
    has(s.importance) && { title: `Why ${s.title} Is Important`, body: <Paragraphs items={s.importance} /> },
    has(s.advantages) && { nav: "Advantages", title: "Advantages", body: <Marked items={s.advantages} icon={Check} /> },
    has(s.disadvantages) && { nav: "Limitations", title: "Disadvantages & Limitations", body: <Marked items={s.disadvantages} icon={TriangleAlert} warn /> },
    has(s.mistakes) && { nav: "Common mistakes", title: "Common Mistakes to Avoid", body: <Marked items={s.mistakes} icon={TriangleAlert} warn /> },
    s.note && { title: "Important to Know", body: <div className="cr-svc-panel"><Paragraphs items={[s.note]} /></div> },
    has(s.faqs) && {
      nav: "FAQs",
      title: "Frequently Asked Questions",
      body: (
        <div className="cr-svc-faq">
          {s.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      ),
    },
  ]
    .filter(Boolean)
    .map((x) => ({ ...x, id: x.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }));
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const base = allServices.find((x) => x.slug === slug);
  if (!base) notFound();

  const s = { ...base, ...(serviceContent[slug] || {}) };
  const sections = sectionsOf(s);
  const links = sections.filter((x) => x.nav);
  const related = (s.group ? allServices.filter((x) => x.group === s.group) : services).filter((x) => x.slug !== slug).slice(0, 6);

  return (
    <main className="cr-home cr-theme">
      {/* HEADER */}
      <section className="cr-svc-head">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/services" className="hover:text-gold">Services</Link>
              {s.group ? ` / ${s.group}` : ""}
            </nav>
            <h1>{s.title}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">{s.tagline || s.short}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#enquiry" className="cr-nav-btn cr-btn-brand cr-svc-dark cr-btn-big">
                Get a Free Consultation <ArrowRight aria-hidden="true" />
              </a>
              <a href="https://wa.me/918800672422" target="_blank" rel="noopener noreferrer" className="cr-nav-btn cr-nav-line cr-btn-big">
                <MessageCircle aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>
          <Image src={imageFor(s)} alt="" width={900} height={600} priority sizes="(min-width: 1024px) 580px, 100vw" className="cr-svc-img" />
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            {links.length > 3 && (
              <nav aria-label="On this page" className="cr-svc-nav">
                <p className="font-bold text-ink">On this page</p>
                <ul>
                  {links.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.nav}</a></li>)}
                </ul>
              </nav>
            )}

            {sections.map((x) => (
              <section key={x.id} id={x.id} className="cr-svc-section">
                <h2>{x.title}</h2>
                {x.body}
              </section>
            ))}
          </div>

          <aside id="enquiry" className="scroll-mt-28 space-y-5 lg:sticky lg:top-28 lg:self-start">
            <EnquiryForm defaultService={s.title} />
            {s.timeline && (
              <div className="cr-svc-panel">
                <h2 className="flex items-center gap-2 font-[700] text-ink">
                  <Clock className="h-5 w-5 text-gold" aria-hidden="true" /> Typical Timeline
                </h2>
                <p className="mt-2 leading-relaxed">{s.timeline}</p>
              </div>
            )}
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-cream">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
            <h2 className="cr-title">Related Services</h2>
            <ul className="cr-svc-rows mt-6">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/services/${r.slug}`} className="cr-svc-row">
                    <span className="min-w-0">
                      <span className="cr-svc-row-name">{r.title}</span>
                      <span className="mt-0.5 block text-[15px] leading-snug">{r.short}</span>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
