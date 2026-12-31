import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "../../../components/EnquiryForm";
import { countryPages, largeFlag } from "../../../data/countryPages";
import "../../../components/home.css";

export const dynamicParams = false;
export const generateStaticParams = () => countryPages.map((c) => ({ slug: c.slug }));

const find = async (params) => {
  const { slug } = await params;
  return countryPages.find((c) => c.slug === slug);
};

export async function generateMetadata({ params }) {
  const c = await find(params);
  if (!c) return {};
  // Search engines should not list a page that has no content yet
  return { title: `${c.name} | Credence Regulatory`, robots: c.ready ? undefined : { index: false } };
}

// Placeholder until the content of each country is ready.
export default async function CountryPage({ params }) {
  const c = await find(params);
  if (!c) notFound();
  if (c.href) redirect(c.href);

  return (
    <main className="cr-home cr-theme cr-tint">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:px-8">
        <div>
          <Image
            src={largeFlag(c)}
            alt={`Flag of ${c.name}`}
            width={640}
            height={640}
            priority
            sizes="128px"
            className="h-28 w-28 rounded-2xl shadow-lg ring-1 ring-black/10 md:h-32 md:w-32"
          />
          <h1 className="cr-title mt-8">Services for {c.name} are coming soon</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            We are preparing this page. If you already have a question about {c.name}, send it with the form and our team will reply.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="cr-nav-btn cr-nav-solid cr-btn-big">
              See current services <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/" className="cr-nav-btn cr-nav-line cr-btn-big">Back to home</Link>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </main>
  );
}
