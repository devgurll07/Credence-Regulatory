import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { services } from "../data/services";
import FooterGlobe from "./FooterGlobe";
import "./footer.css";

const company = [
  { href: "/about", title: "About" },
  { href: "/services", title: "All Services" },
  { href: "/countries", title: "Countries" },
  { href: "/blog", title: "Blog" },
  { href: "/certificates", title: "Certificates" },
  { href: "/contact", title: "Contact" },
];

const subsidiaries = [
  { href: "https://www.deenislawchamber.com/", title: "Deenis Law Chamber" },
  { href: "https://www.jdntechindia.com/", title: "JDN Corporate Tech India LLP" },
];

const contact = [
  { href: "tel:+917042032325", text: "+91 7042032325", icon: Phone },
  { href: "tel:+919211706854", text: "+91 9211706854", icon: Phone },
  { href: "https://wa.me/918800672422", text: "+91 8800672422", icon: MessageCircle, label: "WhatsApp +91 8800672422" },
  { href: "mailto:sales.credenceregulatory@gmail.com", text: "sales.credenceregulatory@gmail.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="cr-foot cr-theme">
      <FooterGlobe>
        <Image src="/images/light/home/cta-earth.webp" alt="" width={1920} height={494} sizes="100vw" />
      </FooterGlobe>

      <div className="cr-foot-body mx-auto grid max-w-[84rem] gap-x-10 gap-y-12 px-4 pb-32 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.25fr_1.7fr_1fr]">
        <div>
          <Link href="/" className="inline-block rounded-xl bg-white px-4 py-3">
            <Image src="/logo-nav.png" alt="Credence Regulatory" width={592} height={180} sizes="180px" className="h-auto w-44" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">
            Global business setup, compliance, trademark and professional services for international businesses.
          </p>
          <ul className="cr-foot-contact mt-6">
            {contact.map((c) => (
              <li key={c.href}>
                <a href={c.href} aria-label={c.label}>
                  <span className="cr-foot-icon"><c.icon aria-hidden="true" /></span>
                  <span className="min-w-0 break-words">{c.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="cr-foot-title">Services</h2>
          <ul className="mt-5 gap-x-8 text-[15px] lg:columns-2">
            {services.map((s) => (
              <li key={s.slug} className="break-inside-avoid pb-2">
                <Link href={`/services/${s.slug}`} className="cr-foot-link">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 md:col-span-2 lg:col-span-1 lg:grid-cols-1">
          <div>
            <h2 className="cr-foot-title">Company</h2>
            <ul className="mt-5 space-y-1.5 text-[15px]">
              {company.map((l) => (
                <li key={l.href}><Link href={l.href} className="cr-foot-link">{l.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="cr-foot-title">Subsidiary companies</h2>
            <ul className="mt-5 space-y-1.5 text-[15px]">
              {subsidiaries.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="cr-foot-link">{l.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* The extra space on phones keeps the floating buttons off this line */}
      <div className="cr-foot-base">
        <div className="relative mx-auto flex max-w-[84rem] flex-col items-start gap-x-8 gap-y-2 px-4 pb-24 pt-4 text-sm font-medium sm:px-6 sm:pb-4 md:flex-row md:items-center">
          <p>&copy; {new Date().getFullYear()} Credence Regulatory. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
