import Image from "next/image";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "../../components/EnquiryForm";
import FaqSection from "../../components/FaqSection";
import { generalFaqs } from "../../data/faqs";
import "../../components/home.css";

export const metadata = {
  title: "Contact Us | Credence Regulatory",
  description: "Get a free consultation for foreign company registration, document attestation and international trademark registration.",
};

const ways = [
  { label: "Call us", value: "+91 7042032325", href: "tel:+917042032325", icon: Phone },
  { label: "Alternate line", value: "+91 9211706854", href: "tel:+919211706854", icon: Phone },
  { label: "WhatsApp", value: "+91 8800672422", href: "https://wa.me/918800672422", icon: MessageCircle },
  { label: "Email", value: "sales.credenceregulatory@gmail.com", href: "mailto:sales.credenceregulatory@gmail.com", icon: Mail },
];

export default function ContactPage() {
  return (
    <main className="cr-home cr-theme">
      {/* HEADER */}
      <section className="cr-banner">
        <Image src="/images/scenes/contact/contact-hero.webp" alt="" width={1920} height={820} sizes="100vw" priority />
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 md:py-28 lg:py-36">
          <div className="max-w-md lg:max-w-xl">
            <h1>
              Let&rsquo;s Talk About <span>Your Business</span>
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              Share your requirement and our experts will get back to you within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS + ENQUIRY FORM */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_30rem] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <h2 className="cr-title">Reach Us Directly</h2>
            <ul className="cr-ways mt-6">
              {ways.map((w) => (
                <li key={w.href}>
                  <a href={w.href}>
                    <span className="cr-ways-icon"><w.icon className="h-5 w-5" aria-hidden="true" /></span>
                    <span className="min-w-0">
                      <span className="block text-sm">{w.label}</span>
                      <span className="block text-[clamp(0.8rem,3.7vw,1rem)] font-semibold text-ink [overflow-wrap:anywhere] sm:text-xl">{w.value}</span>
                    </span>
                    <ArrowRight className="hidden sm:block" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="enquiry" className="scroll-mt-28">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <FaqSection faqs={generalFaqs.slice(0, 5)} title="Before You Contact Us" background="bg-cream" />
    </main>
  );
}
