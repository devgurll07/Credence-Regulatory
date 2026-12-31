import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import VideoBox from "../components/VideoBox";
import ServicesGrid from "../components/ServicesGrid";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import FaqSection from "../components/FaqSection";
import ReviewForm from "../components/ReviewForm";
import Hero from "../components/Hero";
import { generalFaqs } from "../data/faqs";
import ClientLogos from "../components/ClientLogos";
import "../components/home.css";


export const revalidate = 300;

const ticker = [
  "Foreign Company Registration",
  "Apostille",
  "Embassy Attestation",
  "International Trademark",
  "Madrid Protocol Filings",
  "Cross-Border Compliance",
];

const steps = [
  { title: "Free Consultation", text: "Tell us your goal and destination country." },
  { title: "Clear Plan", text: "We share the steps, documents and expected timeline." },
  { title: "We Execute", text: "Our team handles filings, attestation and follow-ups." },
  { title: "Delivery and Support", text: "You receive final documents and ongoing compliance support." },
];

export default function Home() {
  return (
    <main className="cr-home cr-theme">
      <Hero />
      <Stats />
      <ClientLogos />
      <Testimonials />

      {/* TICKER */}
      <section className="cr-ticker overflow-hidden py-4 text-sm font-semibold">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} aria-hidden={i >= ticker.length || undefined}>◆&nbsp; {t}</span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <div className="bg-cream">
        <ServicesGrid />
      </div>

      {/* HOW WE WORK */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <VideoBox title="How We Work" src="/videos/How_We_Work.mp4" poster="/images/home/how-we-work.webp" />
          </Reveal>
          <Reveal>
            <h2 className="cr-title">A Simple, Transparent Process</h2>
            <ol className="cr-steps mt-8">
              {steps.map((st, i) => (
                <li key={st.title} className="flex gap-5">
                  <span className="cr-step-no">{i + 1}</span>
                  <div className="pt-1.5">
                    <p className="text-lg font-semibold text-ink">{st.title}</p>
                    <p className="mt-0.5">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={generalFaqs} background="bg-cream" aside={<ReviewForm />} />

      {/* CTA */}
      <section className="cr-cta">
        <Image src="/images/home/cta-earth.webp" alt="" width={1920} height={640} sizes="100vw" />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 md:py-28">
          <h2 className="cr-title">Planning to Expand to a New Country?</h2>
          <p className="mt-4 text-white/90 sm:text-lg">
            Speak to our experts and get a clear plan for your requirement.
          </p>
          <Link href="/contact" className="cr-nav-btn cr-btn-gold cr-btn-big mt-8">
            Talk to an Expert <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
