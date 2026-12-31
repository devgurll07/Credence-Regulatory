import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "../../components/Reveal";
import VideoBox from "../../components/VideoBox";
import EnquiryForm from "../../components/EnquiryForm";
import "../../components/home.css";

export const metadata = {
  title: "About Us | Credence Regulatory",
  description:
    "Credence Regulatory helps global businesses with foreign company registration, document attestation and international trademark registration.",
};

const goals = [
  {
    title: "Our Mission",
    text: "Make international expansion simple, compliant and stress-free.",
    image: "/images/about/mission.webp",
    alt: "Arrow in the centre of a gold and navy target",
  },
  {
    title: "Our Vision",
    text: "Be the most trusted regulatory partner for global businesses.",
    image: "/images/about/vision.webp",
    alt: "Telescope pointed at the Earth",
  },
];

const reasons = [
  {
    title: "Compliance First",
    text: "Every filing and document is checked against current legal requirements before submission.",
    image: "/images/about/compliance-first.webp",
    alt: "Certificate, stamp and a shield with a check mark",
  },
  {
    title: "Transparent Process",
    text: "Clear timelines, a clear document list and regular updates on your case.",
    image: "/images/about/transparent-process.webp",
    alt: "Checklist beside a magnifying glass",
  },
  {
    title: "Global Perspective",
    text: "We understand cross-border requirements and support clients from different countries.",
    image: "/images/about/global-perspective.webp",
    alt: "Desk globe with a plane and flags",
  },
  {
    title: "Dedicated Support",
    text: "One point of contact, reachable on phone, email and WhatsApp.",
    image: "/images/about/dedicated-support.webp",
    alt: "Headset, chat bubble and phone",
  },
];

function ImageCard({ item, sizes }) {
  return (
    <article className="cr-card h-full">
      <div className="cr-card-img aspect-[3/2]">
        <Image src={item.image} alt={item.alt} width={900} height={600} sizes={sizes} />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
        <p className="mt-2 leading-relaxed">{item.text}</p>
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <main className="cr-home cr-theme">
      {/* HEADER */}
      <section className="cr-banner">
        <Image src="/images/about/about-hero.webp" alt="" width={1920} height={820} sizes="100vw" priority />
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 md:py-32 lg:py-40">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="font-medium text-[#e3c48d]">About Credence Regulatory</p>
            <h1 className="mt-4">
              Your Trusted Partner for Cross-Border <span>Business Compliance</span>
            </h1>
          </div>
        </div>
      </section>

      {/* WHO WE ARE + ENQUIRY FORM */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 md:py-24 lg:flex-row lg:items-start lg:gap-14">
          <div className="min-w-0 flex-1 space-y-12">
            <Reveal>
              <h2 className="cr-title">Who We Are</h2>
              <p className="mt-5 max-w-[42rem] text-lg leading-8">
                Credence Regulatory is a professional services firm that helps international
                businesses set up, protect and grow their presence across borders. We handle
                foreign company registration, document attestation and international
                trademark registration from start to finish.
              </p>
              <p className="mt-4 max-w-[42rem] text-lg leading-8">
                Our aim is simple: remove the legal and paperwork complexity so you can focus on your business.
              </p>
            </Reveal>

            <Reveal>
              <div className="grid gap-6 sm:grid-cols-2">
                {goals.map((g) => (
                  <ImageCard key={g.title} item={g} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
                ))}
              </div>
            </Reveal>

            <Reveal>
              <VideoBox title="Who We Are" src="/videos/who-we-are.mp4" poster="/images/about/who-we-are-poster.webp" />
            </Reveal>
          </div>

          <aside
            id="enquiry"
            className="w-full scroll-mt-24 lg:sticky lg:top-24 lg:w-[22rem] lg:shrink-0 lg:self-start xl:w-[25rem]"
          >
            <EnquiryForm />
          </aside>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
          <Reveal>
            <h2 className="cr-title text-center">Why Choose Us</h2>
          </Reveal>
          <Reveal className="mt-10 md:mt-12">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((r) => (
                <ImageCard key={r.title} item={r} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="cr-cta">
        <Image src="/images/home/cta-earth.webp" alt="" width={1920} height={640} sizes="100vw" />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 md:py-28">
          <h2 className="cr-title">Let&rsquo;s Talk About Your Business</h2>
          <p className="mt-4 text-white/90 sm:text-lg">
            Share your requirement and our experts will guide you on the next steps.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="cr-nav-btn cr-btn-gold cr-btn-big">
              Talk to an Expert <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/918800672422"
              target="_blank"
              rel="noopener noreferrer"
              className="cr-nav-btn cr-line-light cr-btn-big bg-[#050b1e]/60"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
