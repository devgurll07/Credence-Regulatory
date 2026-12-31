import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Landmark, MessageCircle, TriangleAlert } from "lucide-react";
import EnquiryForm from "../../../../components/EnquiryForm";
import CountryNote from "../../../../components/CountryNote";
import { Faq, Marked, Paragraphs, Points, Steps } from "../../../../components/ServiceBlocks";
import { countryPages, largeFlag } from "../../../../data/countryPages";
import { countryContent } from "../../../../data/countries";
import "../../../../components/home.css";
import "../../../../components/service.css";

export const dynamicParams = false;

// Only services with full content ("overview") get their own page
export const generateStaticParams = () =>
  Object.entries(countryContent).flatMap(([slug, x]) => x.services.filter((s) => s.overview).map((s) => ({ slug, service: s.slug })));

const find = async (params) => {
  const { slug, service } = await params;
  const c = countryPages.find((k) => k.slug === slug);
  const x = countryContent[slug];
  return { c, x, s: x?.services.find((k) => k.slug === service) };
};

export async function generateMetadata({ params }) {
  const { c, s } = await find(params);
  return s ? { title: `${s.title} in ${c.name} | Credence Regulatory`, description: s.short } : {};
}

export default async function CountryServicePage({ params }) {
  const { c, x, s } = await find(params);
  if (!s) notFound();
  const home = `/countries/${c.slug}`;

  const sections = [
    { id: "overview", title: "Overview", body: <Paragraphs items={s.overview} /> },
    { id: "who", title: "Who needs it", body: <Marked items={s.who} icon={Check} /> },
    { id: "procedure", title: "Procedure", body: <Steps items={s.steps} /> },
    { id: "documents", title: "Documents required", body: <div className="cr-svc-panel"><Marked items={s.documents} icon={Check} /></div> },
    { id: "details", title: "Good to know", body: <Points items={s.points} /> },
    { id: "mistakes", title: "Common mistakes", body: <Marked items={s.mistakes} icon={TriangleAlert} warn /> },
    { id: "faqs", title: "FAQs", body: <Faq items={s.faqs} /> },
  ];

  return (
    <main className="cr-home cr-theme">
      <section className="cr-svc-head">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-1.5 text-sm">
              <Link href="/countries" className="hover:text-gold">Countries</Link> /
              <Link href={home} className="inline-flex items-center gap-1.5 hover:text-gold">
                <Image src={largeFlag(c)} alt="" width={640} height={640} sizes="20px" className="h-5 w-5 rounded" /> {c.name}
              </Link>
            </nav>
            <h1>{s.title}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">{s.short}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#enquiry" className="cr-nav-btn cr-btn-brand cr-svc-dark cr-btn-big">Get a Free Consultation <ArrowRight aria-hidden="true" /></a>
              <a href="https://wa.me/918800672422" target="_blank" rel="noopener noreferrer" className="cr-nav-btn cr-nav-line cr-btn-big"><MessageCircle aria-hidden="true" /> Chat on WhatsApp</a>
            </div>
          </div>
          <Image src={`/images/light/home/${s.image}.webp`} alt="" width={900} height={600} priority sizes="(min-width: 1024px) 580px, 100vw" className="cr-svc-img" />
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <nav aria-label="On this page" className="cr-svc-nav">
              <p className="font-bold text-ink">On this page</p>
              <ul>{sections.map((k) => <li key={k.id}><a href={`#${k.id}`}>{k.title}</a></li>)}</ul>
            </nav>
            {sections.map((k) => (
              <section key={k.id} id={k.id} className="cr-svc-section">
                <h2>{k.title}</h2>
                {k.body}
              </section>
            ))}
            <section className="cr-svc-section"><CountryNote checked={x.checked} sources={s.sources} /></section>
          </div>
          <aside id="enquiry" className="scroll-mt-28 space-y-5 lg:sticky lg:top-28 lg:self-start">
            <EnquiryForm options={x.services.map((k) => `${c.name}: ${k.title}`)} defaultService={`${c.name}: ${s.title}`} />
            <div className="cr-svc-panel">
              <p className="flex items-center gap-2 font-bold text-ink"><Landmark className="h-5 w-5 text-gold" aria-hidden="true" /> Responsible authority</p>
              <p className="mt-2 leading-relaxed">{s.authority}</p>
            </div>
          </aside>
        </div>
      </div>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="cr-title">More services for {c.name}</h2>
          <ul className="cr-svc-rows mt-6">
            {x.services.filter((k) => k !== s).map((k) => (
              <li key={k.slug}>
                <Link href={`${home}/${k.slug}`} className="cr-svc-row">
                  <span className="min-w-0">
                    <span className="cr-svc-row-name">{k.title}</span>
                    <span className="mt-0.5 block text-[15px] leading-snug">{k.short}</span>
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
