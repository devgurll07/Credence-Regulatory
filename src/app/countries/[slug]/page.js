import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import EnquiryForm from "../../../components/EnquiryForm";
import CountryNote from "../../../components/CountryNote";
import { Faq, Marked, Paragraphs, Steps } from "../../../components/ServiceBlocks";
import { countryPages, countryHref, inSentence, largeFlag } from "../../../data/countryPages";
import { countryContent } from "../../../data/countries";
import "../../../components/home.css";
import "../../../components/service.css";

export const dynamicParams = false;
export const generateStaticParams = () => countryPages.map((c) => ({ slug: c.slug }));

const find = async (params) => {
  const { slug } = await params;
  return countryPages.find((c) => c.slug === slug);
};

export async function generateMetadata({ params }) {
  const c = await find(params);
  if (!c) return {};
  const x = countryContent[c.slug];
  if (x) return { title: `${x.title} | Credence Regulatory`, description: x.tagline };
  // Search engines should not list a page that has no content yet
  return { title: `${c.name} | Credence Regulatory`, robots: { index: false } };
}

function ComingSoon({ c }) {
  return (
    <main className="cr-home cr-theme cr-tint">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:px-8">
        <div>
          <Image src={largeFlag(c)} alt={`Flag of ${c.name}`} width={640} height={640} priority sizes="128px" className="h-28 w-28 rounded-2xl shadow-lg ring-1 ring-black/10" />
          <h1 className="cr-title mt-8">Services for {inSentence(c)} are coming soon</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            We are preparing this page. If you already have a question about {inSentence(c)}, send it with the form and our team will reply.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/countries" className="cr-nav-btn cr-nav-solid cr-btn-big">See available countries <ArrowRight aria-hidden="true" /></Link>
            <Link href="/" className="cr-nav-btn cr-nav-line cr-btn-big">Back to home</Link>
          </div>
        </div>
        <EnquiryForm options={[`${c.name}: general enquiry`]} defaultService={`${c.name}: general enquiry`} />
      </div>
    </main>
  );
}

export default async function CountryPage({ params }) {
  const c = await find(params);
  if (!c) notFound();
  if (c.href) redirect(c.href);
  const x = countryContent[c.slug];
  if (!x) return <ComingSoon c={c} />;

  const general = `${c.name}: general enquiry`;
  // Services that have their own page are links. The others are explained on this page.
  const linked = x.services.every((s) => s.overview);
  const sources = [...new Map(x.services.filter((s) => s.source).map((s) => [s.source[1], s.source])).values()];

  return (
    <main className="cr-home cr-theme">
      <section className="cr-svc-head">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm">
              <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/countries" className="hover:text-gold">Countries</Link>
            </nav>
            <Image src={largeFlag(c)} alt={`Flag of ${c.name}`} width={640} height={640} priority sizes="64px" className="mt-6 h-14 w-14 rounded-xl shadow-md ring-1 ring-black/10" />
            <h1>{x.title}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">{x.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#enquiry" className="cr-nav-btn cr-btn-brand cr-svc-dark cr-btn-big">Get a Free Consultation <ArrowRight aria-hidden="true" /></a>
              <a href="#services" className="cr-nav-btn cr-nav-line cr-btn-big">See the services</a>
            </div>
          </div>
          <Image src={x.image} alt="" width={900} height={600} priority sizes="(min-width: 1024px) 580px, 100vw" className="cr-svc-img" />
        </div>
      </section>

      <div className="bg-white">
        <dl className="cr-land-facts mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-16">
          {x.facts.map((f) => (
            <div key={f.title}>
              <dt>{f.title}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 md:pt-20">
          <h2 className="cr-title">What to know first</h2>
          <div className="mt-5"><Paragraphs items={x.intro} /></div>
        </div>

        <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-14 sm:px-6 md:pt-20">
          <h2 className="cr-title">Our services for {inSentence(c)}</h2>
          {linked ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
              {x.services.map((s) => (
                <Link key={s.slug} href={`${countryHref(c)}/${s.slug}`} className="cr-card">
                  <span className="cr-card-img block aspect-[3/2]">
                    <Image src={`/images/light/home/${s.image}.webp`} alt="" width={900} height={600} sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw" />
                  </span>
                  <span className="flex flex-1 flex-col p-5 lg:p-4 xl:p-5">
                    <span className="font-bold leading-snug text-ink">{s.title}</span>
                    <span className="mt-2 text-[15px] leading-normal">{s.short}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-gold">View details <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-4">
              {x.services.map((s) => (
                <article key={s.slug} id={s.slug} className="cr-land-service">
                  <div>
                    <h3>{s.title}</h3>
                    <p className="mt-2 text-[15px]">Authority: {s.authority}</p>
                  </div>
                  <div>
                    <p className="mb-5 text-[1.0625rem] leading-relaxed">{s.short}</p>
                    <Marked items={s.points} icon={Check} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <section className="cr-svc-section">
              <h2>How market entry works</h2>
              <Steps items={x.steps} />
            </section>
            {x.documents && (
              <section className="cr-svc-section">
                <h2>Documents you usually need</h2>
                <div className="cr-svc-panel"><Marked items={x.documents} icon={Check} /></div>
              </section>
            )}
            <section className="cr-svc-section">
              <h2>Frequently asked questions</h2>
              <Faq items={x.faqs} />
            </section>
            <section className="cr-svc-section"><CountryNote checked={x.checked} sources={sources} /></section>
          </div>
          <aside id="enquiry" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start">
            <EnquiryForm options={[general, ...x.services.map((s) => `${c.name}: ${s.title}`)]} defaultService={general} />
          </aside>
        </div>
      </div>
    </main>
  );
}
