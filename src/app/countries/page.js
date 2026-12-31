import Image from "next/image";
import Link from "next/link";
import { countryPages, countryHref, largeFlag } from "../../data/countryPages";
import "../../components/home.css";
import "../../components/service.css";

export const metadata = {
  title: "Countries | Credence Regulatory",
  description: "Company setup, product compliance, tax and trademark information by country.",
};

const groups = [
  { title: "Services available", items: countryPages.filter((c) => c.ready) },
  { title: "Coming soon", items: countryPages.filter((c) => !c.ready) },
];

export default function CountriesPage() {
  return (
    <main className="cr-home cr-theme">
      <section className="cr-svc-head">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
          <h1>Compliance, country by country</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">Every market has its own rules. Choose a country to see its services.</p>
        </div>
      </section>
      <div className="bg-white">
        <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 md:py-20">
          {groups.map((g) => (
            <section key={g.title}>
              <h2 className="cr-title">{g.title}</h2>
              <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
                {g.items.map((c) => (
                  <li key={c.slug}>
                    <Link href={countryHref(c)} className="cr-land">
                      <Image src={largeFlag(c)} alt="" width={640} height={640} sizes="56px" />
                      <span>{c.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
